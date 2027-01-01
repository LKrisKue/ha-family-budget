"""Creating, changing and deleting entries through the WebSocket interface."""

from __future__ import annotations

import pytest

from .test_integration import _call

BOOKING = {"category_id": "c1", "person_id": "p2", "kind": "shared", "amount": 7.999, "date": "2026-10-09",
           "note": " Brot ", "place": ""}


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


async def test_amount_changes(hass, entry, client, hass_storage) -> None:
    rows = entry.runtime_data.data["monthly_expenses"]
    assert rows["m1"]["changes"] == []  # the backup is from before
    changes = [{"from": "2026-07-15", "amount": "950"}, {"from": "2026-03-01", "amount": 920.004}]
    stored = [{"from": "2026-03-01", "amount": 920.0}, {"from": "2026-07-01", "amount": 950.0}]
    reply, _ = await _call(client, "save", collection="monthly_expenses", item={**rows["m1"], "changes": changes})
    assert reply["result"]["changes"] == stored

    for wrong in (
        [{"from": "2026-03-01", "amount": -1}],
        [{"from": "x", "amount": 1}],
        [{"from": "2026-03-01", "amount": 1}, {"from": "2026-03-20", "amount": 2}],
        "x",
        [1],
    ):
        reply, _ = await _call(client, "save", collection="monthly_expenses", item={**rows["m1"], "changes": wrong})
        assert reply["error"]["code"] == "invalid"

    # Saved by a panel that does not know changes yet
    old_panel = {k: v for k, v in rows["m1"].items() if k != "changes"}
    await _call(client, "save", collection="monthly_expenses", item={**old_panel, "description": "Kaltmiete"})
    assert (rows["m1"]["description"], rows["m1"]["changes"]) == ("Kaltmiete", stored)

    snapshot = entry.runtime_data.snapshot()
    assert (await _call(client, "import", backup={"format": 2, **snapshot}, replace=True))[0]["success"]
    assert entry.runtime_data.snapshot() == snapshot


async def test_contracts_from_before_the_update_load(hass, entry, client, hass_storage) -> None:
    await hass.config_entries.async_unload(entry.entry_id)
    data = hass_storage[f"family_budget.{entry.entry_id}"]["data"]
    for collection in ("monthly_expenses", "periodic_expenses"):
        for row in data[collection].values():
            del row["changes"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.data["monthly_expenses"]["m1"]["changes"] == []


async def test_one_off_payments(entry, client) -> None:
    rows = entry.runtime_data.data["periodic_expenses"]
    assert rows["q1"]["specials"] == []
    specials = [
        {"id": "b", "date": "2026-11-05", "amount": -30, "note": "Guthaben"},
        {"id": "a", "date": "2026-10-05", "amount": 120.555, "note": " "},
    ]
    reply, _ = await _call(client, "save", collection="periodic_expenses", item={**rows["q1"], "specials": specials})
    stored = reply["result"]["specials"]
    assert [(s["id"], s["amount"], s["note"]) for s in stored] == [("a", 120.56, None), ("b", -30.0, "Guthaben")]
    without = {k: v for k, v in rows["q1"].items() if k != "specials"}
    await _call(client, "save", collection="periodic_expenses", item={**without, "amount": 130})
    assert rows["q1"]["specials"] == stored
    for wrong in ([{"id": "a", "date": "2026-10-05", "amount": 0}], [{"id": "a", "date": "x", "amount": 1}], [stored[0]] * 2, "x", [1]):
        reply, _ = await _call(client, "save", collection="periodic_expenses", item={**rows["q1"], "specials": wrong})
        assert reply["error"]["code"] == "invalid"
