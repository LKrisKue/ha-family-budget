"""Familienbudget: shared household costs split fairly by income – locally in Home Assistant."""

from __future__ import annotations

import pathlib

from homeassistant.components import panel_custom
from homeassistant.components.frontend import add_extra_js_url, async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import CARD_URL, CONF_USERS, DOMAIN, PANEL_PATH, PANEL_URL, STATIC_URL, VERSION
from .reminders import async_schedule
from .store import BudgetStore
from .websocket import async_register_websocket

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type BudgetConfigEntry = ConfigEntry[BudgetStore]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Static files and WebSocket commands (once); the panel follows the config entry."""
    folder = pathlib.Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(folder), True)])
    # The card is available in every dashboard without registering a resource by hand
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")
    async_register_websocket(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: BudgetConfigEntry) -> bool:
    store = BudgetStore(hass, entry.entry_id, entry.title, entry.options.get(CONF_USERS, []))
    await store.async_load()
    entry.runtime_data = store
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="family-budget-panel",
        module_url=f"{PANEL_URL}?v={VERSION}",
        sidebar_title="Budget",
        sidebar_icon="mdi:scale-balance",
        # The panel itself holds no data; websocket.py decides who gets any
        require_admin=False,
        config={},
        embed_iframe=False,
    )
    entry.async_on_unload(async_schedule(hass, store))
    entry.async_on_unload(entry.add_update_listener(_options_changed))
    return True


async def _options_changed(hass: HomeAssistant, entry: BudgetConfigEntry) -> None:
    """New list of users: takes effect at once, also for panels that are open."""
    entry.runtime_data.async_set_users(entry.options.get(CONF_USERS, []))


async def async_unload_entry(hass: HomeAssistant, entry: BudgetConfigEntry) -> bool:
    async_remove_panel(hass, PANEL_PATH)
    await entry.runtime_data.async_close()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: BudgetConfigEntry) -> None:
    """Deleting the integration deletes the household's data."""
    await BudgetStore(hass, entry.entry_id, entry.title).async_remove()
