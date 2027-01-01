"""People, categories and the household's settings."""

from __future__ import annotations

from .test_integration import _call


async def _save(client, collection: str, **item):
    return (await _call(client, "master/save", collection=collection, item=item))[0]


async def _delete(client, collection: str, item_id: str, **extra):
    return await _call(client, "master/delete", collection=collection, item_id=item_id, **extra)


async def test_household(entry, client) -> None:
    _, events = await _call(client, "household", mode="accrual")
    assert events == [{"type": "household", "household": {"name": "Muster", "mode": "accrual", "variable_enabled": True}}]
    await _call(client, "household", name=" Wir ", variable_enabled=False)
    assert entry.runtime_data.household == {"name": "Wir", "mode": "accrual", "variable_enabled": False}
    assert (await _call(client, "household", mode="x"))[0]["error"]["code"] == "invalid_format"


async def test_create_and_rename(entry, client) -> None:
    data = entry.runtime_data.data
    person = (await _save(client, "people", name="Kim"))["result"]
    assert person["color"] == 2
    renamed = (await _save(client, "expense_categories", id="c2", name="Rücklagen"))["result"]
    assert renamed == {"id": "c2", "name": "Rücklagen", "is_savings": True, "limit": None}
    await _save(client, "expense_categories", id="c2", is_savings=False)
    assert data["expense_categories"]["c2"] == {"id": "c2", "name": "Rücklagen", "is_savings": False, "limit": None}

    assert (await _save(client, "expense_categories", name="wohnen"))["error"]["code"] == "duplicate"
    assert (await _save(client, "expense_categories", id="c1", name="WOHNEN"))["success"]
    assert (await _save(client, "people", id="gone", name="X"))["error"]["code"] == "not_found"
    assert (await _save(client, "income_categories"))["error"]["code"] == "invalid"


async def test_category_in_use_moves_its_entries(entry, client) -> None:
    data = entry.runtime_data.data
    before = entry.runtime_data.snapshot()
    for extra in ({}, {"target_id": "c1"}, {"target_id": "gone"}):
        reply, events = await _delete(client, "expense_categories", "c1", **extra)
        assert reply["error"]["code"] == "in_use"
        assert events == []
    assert entry.runtime_data.snapshot() == before

    _, events = await _delete(client, "expense_categories", "c1", target_id="c2")
    # The entries move before the category goes, so no panel ever sees them without one
    assert [e["collection"] for e in events][-1] == "expense_categories"
    for collection in ("monthly_expenses", "periodic_expenses", "variable_expenses"):
        assert {r["category_id"] for r in data[collection].values()} == {"c2"}
    assert (await _delete(client, "expense_categories", "c2"))[0]["error"]["code"] == "last"


async def test_income_category_needs_confirmation(entry, client) -> None:
    assert (await _delete(client, "income_categories", "i1"))[0]["error"]["code"] == "in_use"
    assert (await _delete(client, "income_categories", "i1", discard_income=True))[0]["success"]
    assert entry.runtime_data.data["income"] == {}


async def test_delete_person(entry, client) -> None:
    data = entry.runtime_data.data
    assert (await _delete(client, "people", "p1", discard_income=True))[0]["error"]["code"] == "in_use"
    for collection in ("monthly_expenses", "periodic_expenses", "variable_expenses"):
        for row in list(data[collection].values()):
            await _call(client, "save", collection=collection, item={**row, "person_id": "p2"})
    assert (await _delete(client, "people", "p1"))[0]["error"]["code"] == "in_use"
    assert (await _delete(client, "people", "p1", discard_income=True))[0]["success"]
    assert data["income"] == {}
    assert data["monthly_settlements"]["s1"]["recipient_id"] is None
    assert (await _delete(client, "people", "p2"))[0]["error"]["code"] == "last"


async def test_monthly_limit(entry, client) -> None:
    rows = entry.runtime_data.data["expense_categories"]
    assert rows["c1"]["limit"] is None
    assert (await _save(client, "expense_categories", id="c1", limit=600))["result"]["limit"] == 600.0
    # Renaming, also from an older panel, keeps it
    await _save(client, "expense_categories", id="c1", name="Essen", is_savings=False)
    assert rows["c1"] == {"id": "c1", "name": "Essen", "is_savings": False, "limit": 600.0}
    assert (await _save(client, "expense_categories", id="c1", limit=-5))["error"]["code"] == "invalid"
    await _save(client, "expense_categories", id="c1", limit=None)
    assert rows["c1"]["limit"] is None
