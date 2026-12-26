"""Diagnostics: counts only – names and amounts stay private."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from . import BudgetConfigEntry


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: BudgetConfigEntry) -> dict[str, Any]:
    return {collection: len(rows) for collection, rows in entry.runtime_data.data.items()}
