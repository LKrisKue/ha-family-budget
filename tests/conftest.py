"""Fixtures for tests in a real (test) Home Assistant. All data is invented."""

from __future__ import annotations

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.family_budget.const import CONF_USERS, DOMAIN


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    yield


@pytest.fixture
async def entry(hass, hass_admin_user):
    """The family budget; only the admin fixture user has access."""
    entry = MockConfigEntry(domain=DOMAIN, title="Haushalt Test", options={CONF_USERS: [hass_admin_user.id]})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.fixture
def backup() -> dict:
    contract = {"category_id": "c1", "person_id": "p1", "kind": "shared", "household_id": "h"}
    return {
        "format": 2,
        "created_at": "2026-10-16T10:00:00.000Z",
        "household": {"name": "Muster", "mode": "cash", "variable_enabled": True},
        "people": [{"id": "p1", "name": "Alex", "color": 0}, {"id": "p2", "name": "Robin", "color": 1}],
        "expense_categories": [
            {"id": "c1", "name": "Wohnen", "is_savings": False},
            {"id": "c2", "name": "Sparen", "is_savings": True},
        ],
        "income_categories": [{"id": "i1", "name": "Gehalt"}],
        "monthly_expenses": [
            {**contract, "id": "m1", "description": "Miete", "amount": "900.00", "valid_from": "2026-01-01",
             "valid_until": None, "notice_period_days": 90, "renewal_date": None}
        ],
        "periodic_expenses": [
            {**contract, "id": "q1", "description": "Versicherung", "amount": 120, "interval_months": 12,
             "due_date": "2026-08-31"}
        ],
        "variable_expenses": [
            {**contract, "id": "v1", "amount": 12.5, "date": "2026-10-05", "note": "", "place": "Markt",
             "created_at": "2026-10-05T18:00:00.123+00:00"}
        ],
        "income": [{"id": "e1", "person_id": "p1", "category_id": "i1", "month": "2026-10-01", "amount": 1000}],
        "monthly_settlements": [
            {"id": "s1", "month": "2026-09-01", "amount": 5, "payer_id": "gone", "recipient_id": "p1",
             "part": "base_load", "settled_at": "2026-10-01T08:00:00+00:00", "note": None}
        ],
    }


@pytest.fixture
async def client(hass, entry, hass_ws_client, backup):
    """Connected and subscribed, with the backup's data."""
    await entry.runtime_data.async_import(backup, dry_run=False, replace=False)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await client.receive_json())["success"]
    await client.receive_json()  # the first snapshot
    return client
