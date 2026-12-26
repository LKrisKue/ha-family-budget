"""Reading backups, without Home Assistant."""

from __future__ import annotations

import copy

import pytest

from custom_components.family_budget.logic.backup import BackupError, read_backup, summarize


def test_reads_current_format(backup) -> None:
    household, data = read_backup(backup)
    assert household == {"name": "Muster", "mode": "cash", "variable_enabled": True}
    assert data["monthly_expenses"]["m1"]["amount"] == 900.0
    assert "household_id" not in data["monthly_expenses"]["m1"]
    assert data["variable_expenses"]["v1"]["note"] is None
    assert data["monthly_settlements"]["s1"]["payer_id"] is None
    summary = summarize(data)
    assert summary["counts"]["people"] == 2
    assert (summary["first_month"], summary["last_month"]) == ("2026-10", "2026-10")


def test_reads_former_german_format() -> None:
    household, data = read_backup(
        {
            "erzeugt": "2026-07-01",
            "haushalt": {"name": "Muster", "modus": "rueckstellung", "variable_aktiv": True},
            "personen": [{"id": "p1", "name": "Alex", "farbe": 1}],
            "ausgaben_kategorien": [{"id": "c1", "name": "Wohnen", "ist_sparen": False}],
            "einnahmen_kategorien": [],
            "monatliche_ausgaben": [
                {"id": "m1", "kategorie_id": "c1", "person_id": "p1", "bezeichnung": "Miete", "typ": "Gemeinsame",
                 "betrag": 900}
            ],
            "variable_ausgaben": [
                {"id": "v1", "kategorie_id": "c1", "person_id": "p1", "typ": "Eigene", "betrag": 3,
                 "datum": "2026-07-01", "wo": "Bäcker"}
            ],
            "monatsabschluss": [{"id": "s1", "monat": "2026-06-01", "betrag": 1, "teil": "verbrauch"}],
        }
    )
    assert household["mode"] == "accrual"
    assert data["people"]["p1"]["color"] == 1
    assert data["monthly_expenses"]["m1"]["kind"] == "shared"
    assert data["variable_expenses"]["v1"]["place"] == "Bäcker"
    assert data["monthly_settlements"]["s1"]["part"] == "consumption"


@pytest.mark.parametrize(
    ("collection", "change", "message"),
    [
        ("monthly_expenses", {"amount": -1}, "amount"),
        ("monthly_expenses", {"amount": "nan"}, "amount"),
        ("monthly_expenses", {"person_id": "x"}, "Person fehlt"),
        ("monthly_expenses", {"category_id": "i1"}, "Kategorie fehlt"),
        ("monthly_expenses", {"kind": "other"}, "kind"),
        ("monthly_expenses", {"valid_until": "2025-01-01"}, "Ende liegt vor"),
        ("periodic_expenses", {"interval_months": 0}, "interval_months"),
        ("variable_expenses", {"date": "2026-02-30"}, "date"),
        ("people", {"id": "p2"}, "doppelt"),
        ("people", {"name": "Robin"}, "doppelt"),
    ],
)
def test_rejects_broken_entries(backup, collection, change, message) -> None:
    broken = copy.deepcopy(backup)
    broken[collection][0].update(change)
    with pytest.raises(BackupError, match=message):
        read_backup(broken)


@pytest.mark.parametrize("raw", [[], {}, {"people": []}, {"people": [], "expense_categories": []}])
def test_rejects_other_files(raw) -> None:
    with pytest.raises(BackupError):
        read_backup(raw)
