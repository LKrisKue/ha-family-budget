"""Creating, changing and deleting entries through the WebSocket interface."""

from __future__ import annotations

import pytest

from .test_integration import _call, _subscribe

BOOKING = {"category_id": "c1", "person_id": "p2", "kind": "shared", "amount": 7.999, "date": "2026-10-09",
           "note": " Brot ", "place": ""}


@pytest.fixture
async def client(hass, entry, hass_ws_client, backup):
    await entry.runtime_data.async_import(backup, dry_run=False, replace=False)
    client = await hass_ws_client(hass)
    await _subscribe(client)
    return client


async def test_booking_create_change_delete_restore(entry, client) -> None:
    rows = entry.runtime_data.data["variable_expenses"]
    reply, events = await _call(client, "save", collection="variable_expenses", item=BOOKING)
    row = reply["result"]
    assert (row["amount"], row["note"], row["place"]) == (8.0, "Brot", None)
    assert events == [{"type": "change", "collection": "variable_expenses", "upsert": [row], "delete": []}]

    changed = {**row, "amount": 5, "created_at": None, "extra": 1}
    reply, _ = await _call(client, "save", collection="variable_expenses", item=changed)
    assert reply["result"] == {**row, "amount": 5.0}

    _, events = await _call(client, "delete", collection="variable_expenses", item_id=row["id"])
    assert events[0]["delete"] == [row["id"]]
    assert row["id"] not in rows

    # Editing something the other person has just deleted must not bring it back by accident
    reply, _ = await _call(client, "save", collection="variable_expenses", item=changed)
    assert reply["error"]["code"] == "not_found"
    reply, _ = await _call(client, "save", collection="variable_expenses", item=row, restore=True)
    assert rows[row["id"]] == row


@pytest.mark.parametrize(
    "change",
    [{"amount": -1}, {"amount": None}, {"date": "gestern"}, {"kind": "x"}, {"person_id": "x"}, {"category_id": "i1"}],
)
async def test_invalid_booking_changes_nothing(entry, client, change) -> None:
    before = entry.runtime_data.snapshot()
    reply, events = await _call(client, "save", collection="variable_expenses", item={**BOOKING, **change})
    assert not reply["success"]
    assert events == []
    assert entry.runtime_data.snapshot() == before


async def test_only_expenses_are_editable(client) -> None:
    reply, _ = await _call(client, "save", collection="people", item={"name": "X"})
    assert reply["error"]["code"] == "invalid_format"


async def test_end_contract(entry, client) -> None:
    contract = entry.runtime_data.data["monthly_expenses"]["m1"]
    reply, _ = await _call(client, "save", collection="monthly_expenses", item={**contract, "valid_until": "2026-10-31"})
    assert reply["result"]["valid_until"] == "2026-10-31"
    reply, _ = await _call(client, "save", collection="monthly_expenses", item={**contract, "valid_until": "2025-10-31"})
    assert reply["error"]["code"] == "invalid"


async def test_income_is_set_all_or_nothing(entry, client) -> None:
    rows = entry.runtime_data.data["income"]

    def item(month: int, amount: float, person: str = "p1") -> dict:
        return {"person_id": person, "category_id": "i1", "month": f"2026-{month:02}-01", "amount": amount}

    _, events = await _call(client, "income", entries=[item(10, 1100), item(11, 1100), item(12, 0)])
    assert len(events) == 1
    assert rows["e1"]["amount"] == 1100
    assert len(rows) == 2

    reply, _ = await _call(client, "income", entries=[item(10, 1), item(11, 1, "gone")])
    assert reply["error"]["code"] == "not_found"
    assert rows["e1"]["amount"] == 1100

    await _call(client, "income", entries=[item(10, 0)])
    assert "e1" not in rows


async def test_settle_and_take_back(entry, client) -> None:
    rows = entry.runtime_data.data["monthly_settlements"]
    settle = {"month": "2026-10-01", "part": "base_load", "amount": 12.5, "payer_id": "p2", "recipient_id": "p1"}
    await _call(client, "settle", **settle)
    await _call(client, "settle", **{**settle, "amount": 13})
    mine = [r for r in rows.values() if r["month"] == "2026-10-01"]
    assert [(r["amount"], r["payer_id"]) for r in mine] == [(13.0, "p2")]
    assert mine[0]["settled_at"]
    await _call(client, "unsettle", month="2026-10-01", part="base_load")
    assert [r["month"] for r in rows.values()] == ["2026-09-01"]
    reply, events = await _call(client, "unsettle", month="2026-10-01", part="base_load")
    assert reply["success"]
    assert events == []


async def test_changes_survive_reload(hass, entry, client) -> None:
    await _call(client, "save", collection="variable_expenses", item=BOOKING)
    before = entry.runtime_data.snapshot()
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert entry.runtime_data.snapshot() == before
