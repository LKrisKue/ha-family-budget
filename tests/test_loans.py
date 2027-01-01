"""Loans hang on the monthly expense that is their instalment."""

from __future__ import annotations

import copy

import pytest

from custom_components.family_budget.logic.backup import read_backup

from .test_integration import _call

LOAN = {
    "type": "credit_line",
    "balance": "5000",
    "balance_date": "2026-10-01",
    "interest": {"amount": 7.9994, "changes": [{"from": "2026-12-05", "amount": 8.5}]},
    "payment_day": 1,
    "limit": 6000,
    "bookings": [
        {"id": "b2", "type": "extra", "date": "2026-12-01", "amount": 100, "note": ""},
        {"id": "b1", "type": "draw", "date": "2026-11-01", "amount": 300.5, "note": " Urlaub "},
    ],
}


async def _save(client, rows, **change):
    return (await _call(client, "save", collection="monthly_expenses", item={**rows["m1"], **change}))[0]


async def test_loan_is_stored_and_survives(hass, entry, client) -> None:
    rows = entry.runtime_data.data["monthly_expenses"]
    assert rows["m1"]["loan"] is None
    loan = (await _save(client, rows, loan=LOAN))["result"]["loan"]
    assert loan["interest"] == {"amount": 7.999, "changes": [{"from": "2026-12-01", "amount": 8.5}]}
    assert [(b["id"], b["note"]) for b in loan["bookings"]] == [("b1", "Urlaub"), ("b2", None)]

    # The contract's own form and older panels do not send the loan
    without = {k: v for k, v in rows["m1"].items() if k != "loan"}
    await _call(client, "save", collection="monthly_expenses", item={**without, "amount": 950})
    assert (rows["m1"]["amount"], rows["m1"]["loan"]) == (950.0, loan)

    snapshot = entry.runtime_data.snapshot()
    assert (await _call(client, "import", backup={"format": 2, **snapshot}, replace=True))[0]["success"]
    assert entry.runtime_data.snapshot() == snapshot

    rows = entry.runtime_data.data["monthly_expenses"]
    await _save(client, rows, loan=None)
    assert rows["m1"]["loan"] is None


@pytest.mark.parametrize(
    "change",
    [
        {"type": "x"},
        {"balance": -1},
        {"balance_date": None},
        {"interest": 5},
        {"interest": {"amount": 51}},
        {"interest": {"amount": "5"}},
        {"payment_day": 0},
        {"payment_day": 32},
        {"bookings": [{"id": "x", "type": "draw", "date": "2026-09-30", "amount": 1}]},
        {"bookings": [{"id": "x", "type": "gift", "date": "2026-10-30", "amount": 1}]},
        {"bookings": [LOAN["bookings"][0]] * 2},
        {"bookings": ["x"]},
        {"repayment": 2},
        {"repayment": {"percent": 2, "amount": 0}},
        {"repayment": {"percent": 51, "amount": 50}},
    ],
)
async def test_broken_loan_changes_nothing(entry, client, change) -> None:
    rows = entry.runtime_data.data["monthly_expenses"]
    before = copy.deepcopy(rows)
    assert (await _save(client, rows, loan={**LOAN, **change}))["error"]["code"] == "invalid"
    assert rows == before


async def test_repayment_apart_from_interest(entry, client) -> None:
    rows = entry.runtime_data.data["monthly_expenses"]
    assert (await _save(client, rows, loan=LOAN))["result"]["loan"]["repayment"] is None
    for repayment in ({"percent": 2.0, "amount": 50.0}, {"percent": None, "amount": 100.0}):
        assert (await _save(client, rows, loan={**LOAN, "repayment": repayment}))["result"]["loan"]["repayment"] == repayment


def test_only_monthly_expenses_have_loans(backup) -> None:
    backup["periodic_expenses"][0]["loan"] = LOAN
    _, data = read_backup(backup)
    assert "loan" not in data["periodic_expenses"]["q1"]


async def test_data_from_before_the_update(hass, entry, client, hass_storage) -> None:
    await hass.config_entries.async_unload(entry.entry_id)
    for row in hass_storage[f"family_budget.{entry.entry_id}"]["data"]["monthly_expenses"].values():
        del row["loan"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.data["monthly_expenses"]["m1"]["loan"] is None
