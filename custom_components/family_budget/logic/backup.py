"""Reads a backup of the web app "Haushaltsrechnung" (or of this integration).

The whole file is checked before anything is stored: a file is taken over completely or not at all.
Backups with the web app's former German keys are understood as well.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, datetime
import math
from typing import Any

type Row = dict[str, Any]

FORMAT = 2
MODES = ("accrual", "cash")
KINDS = ("own", "shared")
PARTS = ("base_load", "consumption")
MAX_AMOUNT = 99_999_999.99
MAX_ROWS = 100_000

# Collection → name shown in messages
COLLECTIONS = {
    "people": "Personen",
    "expense_categories": "Kategorien",
    "income_categories": "Einnahmen-Kategorien",
    "payment_methods": "Zahlungswege",
    "monthly_expenses": "Monatliche Ausgaben",
    "periodic_expenses": "Periodische Ausgaben",
    "variable_expenses": "Variable Ausgaben",
    "income": "Einnahmen",
    "monthly_settlements": "Monatsabschlüsse",
}

_LEGACY_TABLES = {
    "personen": "people",
    "ausgaben_kategorien": "expense_categories",
    "einnahmen_kategorien": "income_categories",
    "monatliche_ausgaben": "monthly_expenses",
    "periodische_ausgaben": "periodic_expenses",
    "variable_ausgaben": "variable_expenses",
    "einnahmen": "income",
    "monatsabschluss": "monthly_settlements",
    "haushalt": "household",
}
_LEGACY_COLUMNS = {
    "kategorie_id": "category_id",
    "bezeichnung": "description",
    "typ": "kind",
    "betrag": "amount",
    "gueltig_ab": "valid_from",
    "gueltig_bis": "valid_until",
    "kuendigungsfrist_tage": "notice_period_days",
    "verlaengerung": "renewal_date",
    "intervall_monate": "interval_months",
    "faellig": "due_date",
    "erstellt_am": "created_at",
    "datum": "date",
    "notiz": "note",
    "wo": "place",
    "monat": "month",
    "farbe": "color",
    "ist_sparen": "is_savings",
    "modus": "mode",
    "variable_aktiv": "variable_enabled",
    "zahler_id": "payer_id",
    "empfaenger_id": "recipient_id",
    "erledigt_am": "settled_at",
    "teil": "part",
}
_VALUES = {
    "kind": {
        "gemeinsame": "shared",
        "gemeinsam": "shared",
        "eigene": "own",
        "eigen": "own",
    },
    "mode": {"rueckstellung": "accrual", "kasse": "cash"},
    "part": {"grundlast": "base_load", "verbrauch": "consumption"},
}


class BackupError(Exception):
    """The file cannot be taken over; the message is shown to the user."""


class FieldError(ValueError):
    """One field of an entry is missing or invalid."""

    def __init__(self, field: str, message: str) -> None:
        super().__init__(message)
        self.field = field


# ─── Fields ────────────────────────────────────────────────────────────────


def _text(value: Any, max_len: int = 200) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Text fehlt")
    if len(value.strip()) > max_len:
        raise ValueError("Text ist zu lang")
    return value.strip()


def _optional_text(value: Any) -> str | None:
    if value is None or (isinstance(value, str) and not value.strip()):
        return None
    return _text(value, 2000)


def _number(value: Any) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float, str)):
        raise ValueError("Betrag fehlt")
    try:
        number = float(value)
    except ValueError as err:
        raise ValueError("Betrag ist keine Zahl") from err
    if not math.isfinite(number) or not 0 <= number <= MAX_AMOUNT:
        raise ValueError("Betrag liegt außerhalb des erlaubten Bereichs")
    return round(number, 2)


def _integer(low: int, high: int) -> Callable[[Any], int]:
    def read(value: Any) -> int:
        if isinstance(value, bool) or not isinstance(value, int) or not low <= value <= high:
            raise ValueError(f"Zahl zwischen {low} und {high} erwartet")
        return value

    return read


def _day(value: Any) -> str:
    try:
        return date.fromisoformat(value[:10]).isoformat()
    except (TypeError, ValueError) as err:
        raise ValueError("Datum fehlt oder ist ungültig") from err


def _month(value: Any) -> str:
    """Months are stored as the first day, like in the web app."""
    return f"{_day(value)[:7]}-01"


def _moment(value: Any) -> str | None:
    if value is None:
        return None
    try:
        return datetime.fromisoformat(value).isoformat()
    except (TypeError, ValueError) as err:
        raise ValueError("Zeitpunkt ist ungültig") from err


def _flag(value: Any) -> bool:
    if value is None:
        return False
    if not isinstance(value, bool):
        raise ValueError("Ja/Nein-Wert erwartet")
    return value


def _choice(options: tuple[str, ...]) -> Callable[[Any], str]:
    def read(value: Any) -> str:
        if value not in options:
            raise ValueError(f"unbekannter Wert „{value}“")
        return value

    return read


MAX_CHANGES = 200


def _changes(value: Any, read: Callable[[Any], float] = _number) -> list[Row]:
    """Later amounts of a contract: from which month (stored as its first day) which amount applies, oldest first."""
    if value is None:
        return []
    if not isinstance(value, list) or len(value) > MAX_CHANGES or not all(isinstance(c, dict) for c in value):
        raise ValueError("Liste von Betragsänderungen erwartet")
    changes = sorted(({"from": _month(c.get("from")), "amount": read(c.get("amount"))} for c in value), key=lambda c: c["from"])
    if len({c["from"] for c in changes}) != len(changes):
        raise ValueError("zwei Beträge für denselben Monat")
    return changes


def _optional(read: Callable[[Any], Any]) -> Callable[[Any], Any]:
    return lambda value: None if value is None or value == "" else read(value)


MAX_SPECIALS = 500


def _signed(value: Any) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not value:
        raise ValueError("Betrag fehlt")
    return _number(value) if value > 0 else -_number(-value)


def _specials(value: Any) -> list[Row]:
    """One-off payments of a contract, such as back payments or penalties; refunds are negative. Oldest first."""
    if value is None:
        return []
    if not isinstance(value, list) or len(value) > MAX_SPECIALS or not all(isinstance(s, dict) for s in value):
        raise ValueError("Liste von Sonderzahlungen erwartet")
    specials = [
        {
            "id": _text(s.get("id"), 64),
            "date": _day(s.get("date")),
            "amount": _signed(s.get("amount")),
            "note": _optional_text(s.get("note")),
        }
        for s in value
    ]
    if len({s["id"] for s in specials}) != len(specials):
        raise ValueError("Eine Sonderzahlung kommt doppelt vor")
    return sorted(specials, key=lambda s: s["date"])


LOAN_TYPES = ("installment", "credit_line")
# draw: money taken from a credit line; extra: additional repayment; balance: debt according to the bank
LOAN_BOOKINGS = ("draw", "extra", "balance")
MAX_LOAN_BOOKINGS = 1000


def _rate(value: Any) -> float:
    """Interest per year in percent."""
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not 0 <= value <= 50:
        raise ValueError("Zinssatz zwischen 0 und 50 % erwartet")
    return round(float(value), 3)


def _repayment(value: Any) -> Row:
    """Charged apart from the interest: a share of the debt with a minimum, or a fixed amount."""
    if not isinstance(value, dict):
        raise ValueError("Tilgung ist unvollständig")
    repayment = {"percent": _optional(_rate)(value.get("percent")), "amount": _number(value.get("amount"))}
    # A share alone would never get to zero
    if not repayment["amount"]:
        raise ValueError("Die Tilgung braucht einen Betrag")
    return repayment


def _loan(value: Any) -> Row | None:
    """What makes a monthly expense the instalment of a loan. The course of the debt is calculated from it."""
    if value is None:
        return None
    if not isinstance(value, dict) or not isinstance(value.get("interest"), dict):
        raise ValueError("Kreditdaten sind unvollständig")
    interest = value["interest"]
    bookings = value.get("bookings") or []
    if not isinstance(bookings, list) or len(bookings) > MAX_LOAN_BOOKINGS or not all(isinstance(b, dict) for b in bookings):
        raise ValueError("Liste von Kreditbuchungen erwartet")
    loan: Row = {
        "type": _choice(LOAN_TYPES)(value.get("type")),
        # The debt known for a day; everything later is calculated
        "balance": _number(value.get("balance")),
        "balance_date": _day(value.get("balance_date")),
        "interest": {"amount": _rate(interest.get("amount")), "changes": _changes(interest.get("changes"), _rate)},
        "payment_day": _integer(1, 31)(value.get("payment_day")),
        "limit": _optional(_number)(value.get("limit")),
        "repayment": _optional(_repayment)(value.get("repayment")),
        "bookings": sorted(
            (
                {
                    "id": _text(b.get("id"), 64),
                    "type": _choice(LOAN_BOOKINGS)(b.get("type")),
                    "date": _day(b.get("date")),
                    "amount": _number(b.get("amount")),
                    "note": _optional_text(b.get("note")),
                }
                for b in bookings
            ),
            key=lambda b: b["date"],
        ),
    }
    if loan["bookings"] and loan["bookings"][0]["date"] < loan["balance_date"]:
        raise ValueError("Eine Kreditbuchung liegt vor der ersten Restschuld")
    if len({b["id"] for b in loan["bookings"]}) != len(loan["bookings"]):
        raise ValueError("Eine Kreditbuchung kommt doppelt vor")
    return loan


_CONTRACT = {
    "category_id": _text,
    "person_id": _text,
    "description": _text,
    "kind": _choice(KINDS),
    # The first amount; later ones are in changes
    "amount": _number,
    "changes": _changes,
    "specials": _specials,
    "valid_from": _optional(_day),
    "valid_until": _optional(_day),
    "notice_period_days": _optional(_integer(0, 730)),
    "renewal_date": _optional(_day),
    "created_at": _moment,
    "payment_method_id": _optional(_text),
}
_FIELDS: dict[str, dict[str, Callable[[Any], Any]]] = {
    "people": {"name": _text, "color": lambda v: 0 if v is None else _integer(0, 100)(v)},
    # limit: what may be spent per month
    "expense_categories": {"name": _text, "is_savings": _flag, "limit": _optional(_number)},
    "income_categories": {"name": _text},
    # via: the method this one is charged to in turn, such as PayPal to a credit card
    "payment_methods": {"name": _text, "via": _optional(_text), "person_id": _optional(_text)},
    "monthly_expenses": {**_CONTRACT, "loan": _loan},
    "periodic_expenses": {**_CONTRACT, "interval_months": _integer(1, 60), "due_date": _day},
    "variable_expenses": {
        "category_id": _text,
        "person_id": _text,
        "kind": _choice(KINDS),
        "amount": _number,
        "date": _day,
        "note": _optional_text,
        "place": _optional_text,
        "created_at": _moment,
        "payment_method_id": _optional(_text),
    },
    "income": {"person_id": _text, "category_id": _text, "month": _month, "amount": _number},
    "monthly_settlements": {
        "month": _month,
        "amount": lambda v: 0.0 if v is None else _number(v),
        "payer_id": _optional(_text),
        "recipient_id": _optional(_text),
        "note": _optional_text,
        "settled_at": _moment,
        "part": lambda v: "base_load" if v is None else _choice(PARTS)(v),
    },
}
# What may exist only once per collection (besides the id)
_UNIQUE = {
    "people": ("name",),
    "expense_categories": ("name",),
    "income_categories": ("name",),
    "payment_methods": ("name",),
    "income": ("person_id", "category_id", "month"),
    "monthly_settlements": ("month", "part"),
}


def read_fields(collection: str, source: Row) -> Row:
    """All known fields of an entry (without id), checked and in their stored form; raises FieldError."""
    row: Row = {}
    for field, read in _FIELDS[collection].items():
        try:
            row[field] = read(source.get(field))
        except ValueError as err:
            raise FieldError(field, str(err)) from err
    if row.get("valid_from") and row.get("valid_until") and row["valid_until"] < row["valid_from"]:
        raise FieldError("valid_until", "Das Ende liegt vor dem Beginn")
    return row


def leads_back(methods: dict[str, Row], start: str, via: str | None) -> bool:
    """Would `start` be charged to itself in the end if it was charged to `via`?"""
    seen = {start}
    while via is not None:
        if via in seen:
            return True
        seen.add(via)
        via = methods[via]["via"] if via in methods else None
    return False


# ─── File ──────────────────────────────────────────────────────────────────


def _modernize(row: Any) -> Row:
    if not isinstance(row, dict):
        raise BackupError("Die Datei enthält einen Eintrag mit unbekanntem Aufbau.")
    result: Row = {}
    for key, value in row.items():
        name = _LEGACY_COLUMNS.get(key, key)
        if isinstance(value, str) and name in _VALUES:
            value = _VALUES[name].get(value.lower(), value)
        result[name] = value
    return result


def _read_rows(collection: str, rows: Any) -> dict[str, Row]:
    label = COLLECTIONS[collection]
    if not isinstance(rows, list):
        raise BackupError(f"{label}: Liste erwartet.")
    result: dict[str, Row] = {}
    seen: set[tuple[Any, ...]] = set()
    for number, raw in enumerate(rows, 1):
        source = _modernize(raw)
        try:
            row: Row = {"id": _text(source.get("id"), 64), **read_fields(collection, source)}
        except ValueError as err:
            field = err.field if isinstance(err, FieldError) else "id"
            raise BackupError(f"{label}, Eintrag {number}, Feld „{field}“: {err}.") from err
        if row["id"] in result:
            raise BackupError(f"{label}, Eintrag {number}: Die Kennung kommt doppelt vor.")
        if unique := _UNIQUE.get(collection):
            key = tuple(row[f] for f in unique)
            if key in seen:
                raise BackupError(f"{label}, Eintrag {number}: Den Eintrag gibt es doppelt.")
            seen.add(key)
        result[row["id"]] = row
    return result


def read_backup(raw: Any) -> tuple[Row, dict[str, dict[str, Row]]]:
    """Returns the household's settings and all collections, or raises BackupError."""
    if not isinstance(raw, dict):
        raise BackupError("Die Datei ist keine Sicherung der Haushaltsrechnung.")
    file = {_LEGACY_TABLES.get(key, key): value for key, value in raw.items()}
    if not isinstance(file.get("people"), list) or not isinstance(file.get("expense_categories"), list):
        raise BackupError("Die Datei ist keine Sicherung der Haushaltsrechnung.")
    if not file["people"]:
        raise BackupError("Die Sicherung enthält keine Personen.")
    if sum(len(file[c]) for c in COLLECTIONS if isinstance(file.get(c), list)) > MAX_ROWS:
        raise BackupError("Die Sicherung ist zu groß.")

    data = {c: _read_rows(c, file.get(c) or []) for c in COLLECTIONS}

    # Every reference must lead somewhere, otherwise amounts would silently drop out of the sums
    for collection in ("monthly_expenses", "periodic_expenses", "variable_expenses", "income"):
        categories = data["income_categories" if collection == "income" else "expense_categories"]
        for number, row in enumerate(data[collection].values(), 1):
            if row["person_id"] not in data["people"]:
                raise BackupError(f"{COLLECTIONS[collection]}, Eintrag {number}: Die Person fehlt in der Datei.")
            if row["category_id"] not in categories:
                raise BackupError(f"{COLLECTIONS[collection]}, Eintrag {number}: Die Kategorie fehlt in der Datei.")
    # A settlement survives the deletion of a person, like in the web app
    for row in data["monthly_settlements"].values():
        for field in ("payer_id", "recipient_id"):
            if row[field] not in data["people"]:
                row[field] = None

    # How something is paid changes no sum: a reference that leads nowhere is left out instead of refusing the file
    methods = data["payment_methods"]
    for key, row in methods.items():
        if row["via"] not in methods or leads_back(methods, key, row["via"]):
            row["via"] = None
        if row["person_id"] not in data["people"]:
            row["person_id"] = None
    for collection in ("monthly_expenses", "periodic_expenses", "variable_expenses"):
        for row in data[collection].values():
            if row["payment_method_id"] not in methods:
                row["payment_method_id"] = None

    source = _modernize(file.get("household") or {})
    try:
        household: Row = {
            "name": _optional(_text)(source.get("name")),
            "mode": _choice(MODES)(source.get("mode") or "accrual"),
            # Older files do not say: bookings in the file mean the feature was in use
            "variable_enabled": (
                _flag(source["variable_enabled"]) if "variable_enabled" in source else bool(data["variable_expenses"])
            ),
        }
    except ValueError as err:
        raise BackupError(f"Haushalt: {err}.") from err
    return household, data


def summarize(data: dict[str, dict[str, Row]]) -> Row:
    """Counts and period – shown before the import is confirmed."""
    months = [r["month"][:7] for r in data["income"].values()]
    months += [r["date"][:7] for r in data["variable_expenses"].values()]
    return {
        "counts": {collection: len(rows) for collection, rows in data.items()},
        "people": [p["name"] for p in data["people"].values()],
        "first_month": min(months, default=None),
        "last_month": max(months, default=None),
    }
