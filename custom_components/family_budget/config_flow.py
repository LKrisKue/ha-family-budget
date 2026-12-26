"""Config flow: name of the household and who may see the budget."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.selector import SelectOptionDict, SelectSelector, SelectSelectorConfig, SelectSelectorMode

from .const import CONF_USERS, DOMAIN, MAX_NAME


async def _users_field(hass: HomeAssistant) -> SelectSelector:
    """All people's accounts of this Home Assistant, none preselected."""
    users = [u for u in await hass.auth.async_get_users() if u.is_active and not u.system_generated]
    return SelectSelector(
        SelectSelectorConfig(
            options=[SelectOptionDict(value=u.id, label=u.name or u.id) for u in users],
            multiple=True,
            mode=SelectSelectorMode.LIST,
        )
    )


class FamilyBudgetConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            name = user_input["name"].strip()
            if not name or len(name) > MAX_NAME:
                errors["name"] = "invalid_name"
            if not user_input[CONF_USERS]:
                errors[CONF_USERS] = "no_users"
            if not errors:
                return self.async_create_entry(title=name, data={}, options={CONF_USERS: user_input[CONF_USERS]})
        schema = vol.Schema(
            {
                vol.Required("name", default="Haushalt"): str,
                vol.Required(CONF_USERS, default=[]): await _users_field(self.hass),
            }
        )
        return self.async_show_form(
            step_id="user", data_schema=self.add_suggested_values_to_schema(schema, user_input), errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return FamilyBudgetOptionsFlow()


class FamilyBudgetOptionsFlow(OptionsFlow):
    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            if user_input[CONF_USERS]:
                return self.async_create_entry(data={CONF_USERS: user_input[CONF_USERS]})
            errors[CONF_USERS] = "no_users"
        # Accounts deleted in the meantime would make the form invalid
        field = await _users_field(self.hass)
        known = {option["value"] for option in field.config["options"]}
        current = [u for u in self.config_entry.options.get(CONF_USERS, []) if u in known]
        return self.async_show_form(
            step_id="init", data_schema=vol.Schema({vol.Required(CONF_USERS, default=current): field}), errors=errors
        )
