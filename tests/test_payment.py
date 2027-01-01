"""How contracts are paid."""

from __future__ import annotations

import copy

from custom_components.family_budget.logic.backup import read_backup

from .test_integration import _call
from .test_master import _delete, _save

EXPENSES = ("monthly_expenses", "periodic_expenses", "variable_expenses")


async def _methods(client) -> dict[str, str]:
    """The chain PayPal → card → account"""
    ids: dict[str, str] = {}
    for name, via in (("Konto", None), ("Karte", "Konto"), ("PayPal", "Karte")):
        ids[name] = (await _save(client, "payment_methods", name=name, via=via and ids[via]))["result"]["id"]
    return ids


async def test_methods_form_a_chain_without_loops(entry, client) -> None:
    ids = await _methods(client)
    rows = entry.runtime_data.data["payment_methods"]
    assert rows[ids["PayPal"]] == {"id": ids["PayPal"], "name": "PayPal", "via": ids["Karte"], "person_id": None}
    for name in ("Konto", "Karte", "PayPal"):
        assert (await _save(client, "payment_methods", id=ids["Konto"], via=ids[name]))["error"]["code"] == "invalid"
    assert (await _save(client, "payment_methods", name="X", via="gone"))["error"]["code"] == "not_found"
    assert (await _save(client, "payment_methods", name="X", person_id="gone"))["error"]["code"] == "not_found"
    assert (await _save(client, "payment_methods", name="paypal"))["error"]["code"] == "duplicate"
    # Renaming keeps the rest
    assert (await _save(client, "payment_methods", id=ids["Karte"], name="Amex"))["result"]["via"] == ids["Konto"]


async def test_contract_keeps_its_method(entry, client) -> None:
    ids = await _methods(client)
    row = entry.runtime_data.data["monthly_expenses"]["m1"]
    assert row["payment_method_id"] is None
    saved = (await _call(client, "save", collection="monthly_expenses", item={**row, "payment_method_id": ids["Karte"]}))[0]
    assert saved["result"]["payment_method_id"] == ids["Karte"]
    # Older panels do not send it
    old = {k: v for k, v in saved["result"].items() if k != "payment_method_id"}
    assert (await _call(client, "save", collection="monthly_expenses", item=old))[0]["result"]["payment_method_id"] == ids["Karte"]
    wrong = {**row, "payment_method_id": "gone"}
    assert (await _call(client, "save", collection="monthly_expenses", item=wrong))[0]["error"]["code"] == "not_found"


async def test_assign_several_at_once(entry, client) -> None:
    ids = await _methods(client)
    data = entry.runtime_data.data
    variable = next(iter(data["variable_expenses"]))
    before = copy.deepcopy(data)
    for items, method in ((["m1", "gone"], ids["Karte"]), (["m1"], "gone")):
        reply, events = await _call(client, "assign_payment", item_ids=items, method_id=method)
        assert reply["error"]["code"] == "not_found"
        assert events == []
    assert data == before
    _, events = await _call(client, "assign_payment", item_ids=["m1", "q1", variable], method_id=ids["PayPal"])
    assert [e["collection"] for e in events] == list(EXPENSES)
    assert data["variable_expenses"][variable]["payment_method_id"] == ids["PayPal"]
    assert data["monthly_expenses"]["m1"] == {**before["monthly_expenses"]["m1"], "payment_method_id": ids["PayPal"]}
    await _call(client, "assign_payment", item_ids=["q1"], method_id=None)
    assert data["periodic_expenses"] == before["periodic_expenses"]


async def test_delete_method(entry, client) -> None:
    ids = await _methods(client)
    data = entry.runtime_data.data
    variable = next(iter(data["variable_expenses"]))
    await _call(client, "assign_payment", item_ids=["m1", "q1", variable], method_id=ids["Karte"])
    assert (await _delete(client, "payment_methods", ids["Karte"], target_id="gone"))[0]["error"]["code"] == "not_found"
    _, events = await _delete(client, "payment_methods", ids["Karte"], target_id=ids["PayPal"])
    assert events[-1]["collection"] == "payment_methods"
    assert data["monthly_expenses"]["m1"]["payment_method_id"] == ids["PayPal"]
    # PayPal was charged to the card, now to what the card was charged to
    assert data["payment_methods"][ids["PayPal"]]["via"] == ids["Konto"]
    await _delete(client, "payment_methods", ids["PayPal"])
    assert data["periodic_expenses"]["q1"]["payment_method_id"] is None
    assert data["variable_expenses"][variable]["payment_method_id"] is None
    # The last one may go as well
    assert (await _delete(client, "payment_methods", ids["Konto"]))[0]["success"]


async def test_owner_is_deleted(entry, client) -> None:
    person = (await _save(client, "people", name="Kim"))["result"]["id"]
    method = (await _save(client, "payment_methods", name="Konto Kim", person_id=person))["result"]["id"]
    assert (await _delete(client, "people", person))[0]["success"]
    assert entry.runtime_data.data["payment_methods"][method]["person_id"] is None


def test_backup(backup) -> None:
    assert read_backup(backup)[1]["payment_methods"] == {}
    backup["payment_methods"] = [
        {"id": "a", "name": "Konto", "via": "gone", "person_id": "gone"},
        {"id": "b", "name": "Karte", "via": "c"},
        {"id": "c", "name": "PayPal", "via": "b"},
    ]
    backup["monthly_expenses"][0]["payment_method_id"] = "b"
    backup["periodic_expenses"][0]["payment_method_id"] = "gone"
    _, data = read_backup(backup)
    methods = data["payment_methods"]
    assert (methods["a"]["via"], methods["a"]["person_id"]) == (None, None)
    # A loop is cut at one place
    assert sorted(str(methods[k]["via"]) for k in "bc") == ["None", "b"]
    assert data["monthly_expenses"][backup["monthly_expenses"][0]["id"]]["payment_method_id"] == "b"
    assert data["periodic_expenses"][backup["periodic_expenses"][0]["id"]]["payment_method_id"] is None


async def test_data_from_before_the_update(hass, entry, client, hass_storage) -> None:
    await hass.config_entries.async_unload(entry.entry_id)
    stored = hass_storage[f"family_budget.{entry.entry_id}"]["data"]
    stored.pop("payment_methods")
    for collection in EXPENSES:
        for row in stored[collection].values():
            del row["payment_method_id"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    data = entry.runtime_data.data
    assert data["payment_methods"] == {}
    for collection in EXPENSES:
        assert all(row["payment_method_id"] is None for row in data[collection].values())
