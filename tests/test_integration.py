"""Setup, access rules and import through the WebSocket interface."""

from __future__ import annotations

import pytest

from homeassistant.config_entries import SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType

from custom_components.family_budget.const import CONF_USERS, DOMAIN
from custom_components.family_budget.diagnostics import async_get_config_entry_diagnostics


async def _call(client, command: str, **msg):
    await client.send_json_auto_id({"type": f"{DOMAIN}/{command}", **msg})
    events = []
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply, events
        events.append(reply["event"])


async def _subscribe(client):
    reply, _ = await _call(client, "subscribe")
    assert reply["success"], reply
    return (await client.receive_json())["event"]


async def test_setup_registers_panel(hass, entry) -> None:
    assert "budget" in hass.data["frontend_panels"]


async def test_import_checks_then_replaces(hass, entry, hass_ws_client, backup) -> None:
    client = await hass_ws_client(hass)
    assert (await _subscribe(client))["data"]["people"] == []

    checked, events = await _call(client, "import", backup=backup, dry_run=True)
    assert checked["result"]["counts"]["monthly_expenses"] == 1
    assert events == []
    assert entry.runtime_data.is_empty

    done, events = await _call(client, "import", backup=backup)
    assert done["success"]
    assert events[0]["data"]["household"]["name"] == "Muster"
    assert len(events[0]["data"]["income"]) == 1

    # Existing data is only replaced when asked to
    again, _ = await _call(client, "import", backup=backup)
    assert again["error"]["code"] == "not_empty"
    again, _ = await _call(client, "import", backup=backup, replace=True)
    assert again["success"]


async def test_broken_import_changes_nothing(hass, entry, hass_ws_client, backup) -> None:
    client = await hass_ws_client(hass)
    await _call(client, "import", backup=backup)
    before = entry.runtime_data.snapshot()
    backup["income"][0]["amount"] = "viel"
    reply, _ = await _call(client, "import", backup=backup, replace=True)
    assert reply["error"]["code"] == "invalid_backup"
    assert entry.runtime_data.snapshot() == before


async def test_exported_snapshot_can_be_imported(hass, entry, hass_ws_client, backup) -> None:
    client = await hass_ws_client(hass)
    await _call(client, "import", backup=backup)
    before = entry.runtime_data.snapshot()
    reply, _ = await _call(client, "import", backup={"format": 2, **before}, replace=True)
    assert reply["success"], reply
    assert entry.runtime_data.snapshot() == before


async def test_data_survives_reload(hass, entry, hass_ws_client, backup) -> None:
    client = await hass_ws_client(hass)
    await _subscribe(client)
    await _call(client, "import", backup=backup)
    before = entry.runtime_data.snapshot()
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert (await client.receive_json())["event"] == {"type": "closed"}
    assert entry.runtime_data.snapshot() == before


async def test_start_without_backup(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    same, _ = await _call(client, "start", people=["Alex", "alex"])
    assert same["error"]["code"] == "duplicate"
    assert (await _call(client, "start", people=["Alex", "Robin"]))[0]["success"]
    assert [p["name"] for p in entry.runtime_data.data["people"].values()] == ["Alex", "Robin"]
    assert (await _call(client, "start", people=["Kim"]))[0]["error"]["code"] == "not_empty"


@pytest.mark.parametrize(
    ("command", "extra"),
    [
        ("subscribe", {}),
        ("start", {"people": ["X"]}),
        ("import", {"backup": {}}),
        ("import", {"backup": {}, "dry_run": True}),
        ("save", {"collection": "variable_expenses", "item": {}}),
        ("delete", {"collection": "variable_expenses", "item_id": "v1"}),
        ("income", {"entries": [{}]}),
        ("settle", {"month": "2026-10-01", "part": "base_load", "amount": 1}),
        ("unsettle", {"month": "2026-10-01", "part": "base_load"}),
        ("household", {"mode": "cash"}),
        ("master/save", {"collection": "people", "item": {"name": "X"}}),
        ("master/delete", {"collection": "people", "item_id": "p1"}),
        ("reminders", {}),
        ("reminders/set", {"recipients": [], "days": 14}),
        ("reminders/test", {}),
    ],
)
async def test_other_users_get_nothing(hass, entry, hass_ws_client, hass_read_only_access_token, command, extra) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    reply, events = await _call(client, command, **extra)
    assert reply["error"]["code"] == "unauthorized"
    assert events == []


async def test_admin_without_permission_is_locked_out(hass, entry, hass_ws_client, hass_read_only_user, backup) -> None:
    """Withdrawing access works at once, for administrators too."""
    client = await hass_ws_client(hass)
    await _subscribe(client)
    hass.config_entries.async_update_entry(entry, options={CONF_USERS: [hass_read_only_user.id]})
    await hass.async_block_till_done()
    assert (await client.receive_json())["event"] == {"type": "denied"}
    # Later changes do not reach the panel any more
    await entry.runtime_data.async_import(backup, dry_run=False, replace=False)
    reply, events = await _call(client, "subscribe")
    assert reply["error"]["code"] == "unauthorized"
    assert events == []


async def test_diagnostics_hold_counts_only(hass, entry, backup) -> None:
    await entry.runtime_data.async_import(backup, dry_run=False, replace=False)
    result = await async_get_config_entry_diagnostics(hass, entry)
    assert all(isinstance(value, int) for value in result.values())


async def test_config_and_options_flow(hass, hass_admin_user, hass_read_only_user) -> None:
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert flow["type"] is FlowResultType.FORM
    empty = await hass.config_entries.flow.async_configure(flow["flow_id"], {"name": "Wir", CONF_USERS: []})
    assert empty["errors"] == {CONF_USERS: "no_users"}
    done = await hass.config_entries.flow.async_configure(
        flow["flow_id"], {"name": "Wir", CONF_USERS: [hass_admin_user.id]}
    )
    assert done["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    entry = done["result"]
    assert entry.runtime_data.may_access(hass_admin_user.id)

    options = await hass.config_entries.options.async_init(entry.entry_id)
    await hass.config_entries.options.async_configure(options["flow_id"], {CONF_USERS: [hass_read_only_user.id]})
    await hass.async_block_till_done()
    assert entry.runtime_data.may_access(hass_read_only_user.id)
    assert not entry.runtime_data.may_access(hass_admin_user.id)
