"""Local data of the family budget: one JSON file in .storage, changes pushed to listeners.

The only place that writes. Who may read or write is decided in websocket.py with `may_access`.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any
from uuid import uuid4

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES, DOMAIN, MAX_PEOPLE, STORAGE_VERSION
from .logic.backup import COLLECTIONS, FieldError, leads_back, read_backup, read_fields, summarize

type Row = dict[str, Any]
type Event = dict[str, Any]
type Listener = Callable[[Event], None]


class BudgetError(Exception):
    """A request that breaks a rule; the message is shown to the user."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


# Entries with a form of their own; income and settlements are addressed by month instead
EDITABLE = ("monthly_expenses", "periodic_expenses", "variable_expenses")
# Lists everything else refers to
MASTER = ("people", "expense_categories", "income_categories", "payment_methods")
SAVE_DELAY = 1


class BudgetStore:
    """Holds and saves all data of one household."""

    def __init__(self, hass: HomeAssistant, entry_id: str, name: str, users: Iterable[str] = ()) -> None:
        self.hass = hass
        # private: file readable by Home Assistant's own system user only
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}", private=True)
        self._listeners: set[Listener] = set()
        self._users = frozenset(users)
        self.household: dict[str, Any] = {"name": name, "mode": "accrual", "variable_enabled": False}
        self.data: dict[str, dict[str, dict[str, Any]]] = {c: {} for c in COLLECTIONS}
        # Notify actions that are told about cancellation deadlines, and how many days ahead.
        # Belongs to this Home Assistant, not to the household: neither exported nor replaced by an import.
        self.reminders: Row = {"recipients": [], "days": 14}
        # Expense id → deadline it was last reminded of
        self.reminded: dict[str, Row] = {}

    # ─── Access ────────────────────────────────────────────────────────────

    def may_access(self, user_id: str) -> bool:
        """Only chosen users – being an administrator is not enough."""
        return user_id in self._users

    @callback
    def async_set_users(self, users: Iterable[str]) -> None:
        self._users = frozenset(users)
        self._send({"type": "access"})

    # ─── Loading, saving, listening ────────────────────────────────────────

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if not stored:
            return
        self.household = {**self.household, **stored.get("household", {})}
        self.reminders = {**self.reminders, **stored.get("reminders", {})}
        self.reminded = dict(stored.get("reminded", {}))
        for collection in COLLECTIONS:
            self.data[collection] = dict(stored.get(collection, {}))
        # Contracts saved before 0.5.0 only know one amount
        for collection in ("monthly_expenses", "periodic_expenses"):
            for row in self.data[collection].values():
                row.setdefault("changes", [])
                row.setdefault("specials", [])
        # How something is paid: since 0.8.0, for single purchases since 0.9.0
        for collection in EDITABLE:
            for row in self.data[collection].values():
                row.setdefault("payment_method_id", None)
        # … and nothing about one-off payments, loans and limits before 0.6.0
        for row in self.data["monthly_expenses"].values():
            row.setdefault("loan", None)
        for row in self.data["expense_categories"].values():
            row.setdefault("limit", None)

    def _serialize(self) -> dict[str, Any]:
        return {
            "household": self.household,
            "reminders": self.reminders,
            "reminded": self.reminded,
            **self.data,
        }

    async def async_save(self) -> None:
        await self._store.async_save(self._serialize())

    async def async_remove(self) -> None:
        await self._store.async_remove()

    @callback
    def async_listen(self, listener: Listener) -> Callable[[], None]:
        self._listeners.add(listener)
        return lambda: self._listeners.discard(listener)

    @callback
    def _send(self, event: Event) -> None:
        for listener in list(self._listeners):
            listener(event)

    async def async_close(self) -> None:
        """The integration is unloaded: open panels subscribe again on their own."""
        await self.async_save()
        self._send({"type": "closed"})
        self._listeners.clear()

    @callback
    def _apply(self, collection: str, *, upsert: Iterable[Row] = (), delete: Iterable[str] = ()) -> None:
        """The one way a change gets in: into the data, to the disk and to all open panels."""
        rows = list(upsert)
        # Only ids that existed; an income of 0 may never have been stored
        gone = [key for key in delete if self.data[collection].pop(key, None) is not None]
        self.data[collection].update((row["id"], row) for row in rows)
        if rows or gone:
            self._store.async_delay_save(self._serialize, SAVE_DELAY)
            self._send({"type": "change", "collection": collection, "upsert": rows, "delete": gone})

    def _read(self, collection: str, source: Row) -> Row:
        """Checks the fields and that person and category exist."""
        try:
            row = read_fields(collection, source)
        except FieldError as err:
            raise BudgetError("invalid", f"{err} ({err.field})") from err
        if "category_id" in row:
            categories = "income_categories" if collection == "income" else "expense_categories"
            if row["category_id"] not in self.data[categories]:
                raise BudgetError("not_found", "Die Kategorie gibt es nicht mehr")
        for field in ("person_id", "payer_id", "recipient_id"):
            if row.get(field) is not None and row[field] not in self.data["people"]:
                raise BudgetError("not_found", "Die Person gibt es nicht mehr")
        for field in ("payment_method_id", "via"):
            if row.get(field) is not None and row[field] not in self.data["payment_methods"]:
                raise BudgetError("not_found", "Den Zahlungsweg gibt es nicht mehr")
        return row

    # ─── Entries ───────────────────────────────────────────────────────────

    @callback
    def async_save_item(self, collection: str, source: Row, *, restore: bool = False) -> Row:
        """Creates (no id) or changes an expense. `restore` brings a deleted one back under its old id."""
        key = source.get("id")
        old = self.data[collection].get(key) if key else None
        if key and old is None and not restore:
            raise BudgetError("not_found", "Der Eintrag wurde inzwischen gelöscht")
        if old:
            # Left out means unchanged: a panel from before an update must not wipe what it does not know
            source = {**{field: old[field] for field in ("changes", "specials", "loan", "payment_method_id") if field in old}, **source}
        row = {"id": key or str(uuid4()), **self._read(collection, source)}
        if not restore:
            row["created_at"] = old["created_at"] if old else dt_util.utcnow().isoformat()
        self._apply(collection, upsert=[row])
        return row

    @callback
    def async_delete_item(self, collection: str, key: str) -> None:
        self._apply(collection, delete=[key])

    @callback
    def async_assign_payment(self, keys: list[str], method: str | None) -> None:
        """Sets how several expenses are paid – all or none."""
        if method is not None and method not in self.data["payment_methods"]:
            raise BudgetError("not_found", "Den Zahlungsweg gibt es nicht mehr")
        found = {c: [self.data[c][key] for key in keys if key in self.data[c]] for c in EDITABLE}
        if sum(len(rows) for rows in found.values()) != len(set(keys)):
            raise BudgetError("not_found", "Ein Eintrag wurde inzwischen gelöscht")
        for collection, rows in found.items():
            self._apply(collection, upsert=[{**r, "payment_method_id": method} for r in rows])

    @callback
    def async_set_income(self, entries: list[Row]) -> None:
        """Sets the amount per person, category and month – all entries or none. 0 removes the entry."""
        existing = {(r["person_id"], r["category_id"], r["month"]): r["id"] for r in self.data["income"].values()}
        upsert: dict[str, Row] = {}
        delete: set[str] = set()
        for source in entries:
            row = self._read("income", source)
            place = (row["person_id"], row["category_id"], row["month"])
            key = existing.setdefault(place, str(uuid4()))
            upsert.pop(key, None)
            delete.discard(key)
            if row["amount"]:
                upsert[key] = {"id": key, **row}
            else:
                delete.add(key)
        self._apply("income", upsert=upsert.values(), delete=delete)

    def _settlement_id(self, month: str, part: str) -> str | None:
        rows = self.data["monthly_settlements"].values()
        return next((r["id"] for r in rows if r["month"] == month and r["part"] == part), None)

    @callback
    def async_settle(self, source: Row) -> None:
        """Notes that a part of a month has been paid."""
        row = self._read("monthly_settlements", {**source, "settled_at": dt_util.utcnow().isoformat()})
        key = self._settlement_id(row["month"], row["part"]) or str(uuid4())
        self._apply("monthly_settlements", upsert=[{"id": key, **row}])

    @callback
    def async_unsettle(self, month: str, part: str) -> None:
        if key := self._settlement_id(month, part):
            self._apply("monthly_settlements", delete=[key])

    def snapshot(self) -> dict[str, Any]:
        return {"household": self.household, **{c: list(rows.values()) for c, rows in self.data.items()}}

    # ─── Reminders ─────────────────────────────────────────────────────────

    @callback
    def async_set_reminders(self, recipients: list[str], days: int) -> None:
        self.reminders = {"recipients": recipients, "days": days}
        self._store.async_delay_save(self._serialize, SAVE_DELAY)

    @callback
    def async_mark_reminded(self, marks: dict[str, Row]) -> None:
        # Contracts that are gone are forgotten along the way
        known = {**self.data["monthly_expenses"], **self.data["periodic_expenses"]}
        self.reminded = {key: mark for key, mark in {**self.reminded, **marks}.items() if key in known}
        self._store.async_delay_save(self._serialize, SAVE_DELAY)

    # ─── People, categories, household ─────────────────────────────────────

    @callback
    def async_set_household(self, fields: Row) -> None:
        self.household = {**self.household, **fields}
        self._store.async_delay_save(self._serialize, SAVE_DELAY)
        self._send({"type": "household", "household": self.household})

    @callback
    def async_save_master(self, collection: str, source: Row) -> Row:
        """Creates (no id) or changes a person or category; fields that are left out stay as they are."""
        rows = self.data[collection]
        key = source.get("id")
        if key and key not in rows:
            raise BudgetError("not_found", "Der Eintrag wurde inzwischen gelöscht")
        if not key and collection == "people":
            if len(rows) >= MAX_PEOPLE:
                raise BudgetError("too_many", f"Mehr als {MAX_PEOPLE} Personen sind nicht möglich")
            used = {p["color"] for p in rows.values()}
            source = {**source, "color": next(c for c in range(MAX_PEOPLE + 1) if c not in used)}
        row = {"id": key or str(uuid4()), **self._read(collection, {**rows.get(key, {}), **source})}
        if any(r["name"].casefold() == row["name"].casefold() for r in rows.values() if r["id"] != row["id"]):
            raise BudgetError("duplicate", "Diesen Namen gibt es schon")
        if collection == "payment_methods" and leads_back(rows, row["id"], row["via"]):
            raise BudgetError("invalid", "Ein Zahlungsweg kann nicht über sich selbst abgebucht werden")
        self._apply(collection, upsert=[row])
        return row

    @callback
    def async_delete_master(self, collection: str, key: str, target: str | None, discard: bool) -> None:
        """Deletes a person or category.

        Expenses are never lost this way: those of a category move to `target`, a person with expenses stays.
        Income entered for it goes too, but only when that was confirmed with `discard`.
        """
        rows = self.data[collection]
        if key not in rows:
            return
        if collection == "payment_methods":
            self._delete_payment_method(key, target)
            return
        field = "person_id" if collection == "people" else "category_id"
        if collection != "income_categories":
            if len(rows) == 1:
                raise BudgetError("last", "Mindestens ein Eintrag muss bleiben")
            used = {c: [r for r in self.data[c].values() if r[field] == key] for c in EDITABLE}
            if any(used.values()):
                if collection == "people":
                    raise BudgetError("in_use", "Dieser Person sind noch Ausgaben zugeordnet")
                if target is None or target == key or target not in rows:
                    raise BudgetError("in_use", "Die Kategorie wird noch verwendet")
                for name, moved in used.items():
                    self._apply(name, upsert=[{**r, "category_id": target} for r in moved])
        if collection != "expense_categories":
            income = [r["id"] for r in self.data["income"].values() if r[field] == key]
            if income and not discard:
                raise BudgetError("in_use", "Dazu sind noch Einnahmen erfasst")
            self._apply("income", delete=income)
        if collection == "people":
            # A settlement survives the person, like in the web app
            self._apply(
                "monthly_settlements",
                upsert=[
                    {**r, **{f: None for f in ("payer_id", "recipient_id") if r[f] == key}}
                    for r in self.data["monthly_settlements"].values()
                    if key in (r["payer_id"], r["recipient_id"])
                ],
            )
            methods = self.data["payment_methods"].values()
            self._apply("payment_methods", upsert=[{**r, "person_id": None} for r in methods if r["person_id"] == key])
        self._apply(collection, delete=[key])

    def _delete_payment_method(self, key: str, target: str | None) -> None:
        """Its expenses move to `target` or are left without one; what was charged to it goes one step further."""
        methods = self.data["payment_methods"]
        if target is not None and (target == key or target not in methods):
            raise BudgetError("not_found", "Den Zahlungsweg gibt es nicht mehr")
        for name in EDITABLE:
            moved = [r for r in self.data[name].values() if r["payment_method_id"] == key]
            self._apply(name, upsert=[{**r, "payment_method_id": target} for r in moved])
        self._apply(
            "payment_methods",
            upsert=[{**r, "via": methods[key]["via"]} for r in methods.values() if r["via"] == key],
            delete=[key],
        )

    # ─── Start and import ──────────────────────────────────────────────────

    @property
    def is_empty(self) -> bool:
        return not self.data["people"]

    async def async_start(self, names: list[str]) -> None:
        """Begin without a backup: people and the usual categories."""
        if not self.is_empty:
            raise BudgetError("not_empty", "Das Budget ist schon eingerichtet")
        if len({n.casefold() for n in names}) != len(names):
            raise BudgetError("duplicate", "Zwei Personen haben denselben Namen")

        def rows(items: Iterable[dict[str, Any]]) -> dict[str, dict[str, Any]]:
            return {(key := str(uuid4())): {"id": key, **item} for item in items}

        self.data["people"] = rows({"name": n, "color": i} for i, n in enumerate(names))
        self.data["expense_categories"] = rows(
            {"name": n, "is_savings": savings, "limit": None} for n, savings in DEFAULT_EXPENSE_CATEGORIES
        )
        self.data["income_categories"] = rows({"name": n} for n in DEFAULT_INCOME_CATEGORIES)
        self.household = {**self.household, "variable_enabled": True}
        await self._replaced()

    async def async_import(self, raw: Any, *, dry_run: bool, replace: bool) -> dict[str, Any]:
        """Takes over a backup completely; raises BackupError before anything is changed."""
        household, data = read_backup(raw)
        summary = summarize(data)
        if dry_run:
            return summary
        if not self.is_empty and not replace:
            raise BudgetError("not_empty", "Es sind schon Daten vorhanden")
        self.household = {**household, "name": household["name"] or self.household["name"]}
        self.data = data
        await self._replaced()
        return summary

    async def _replaced(self) -> None:
        await self.async_save()
        self._send({"type": "snapshot"})
