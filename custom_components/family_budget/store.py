"""Local data of the family budget: one JSON file in .storage, changes pushed to listeners.

The only place that writes. Who may read or write is decided in websocket.py with `may_access`.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any
from uuid import uuid4

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES, DOMAIN, STORAGE_VERSION
from .logic.backup import COLLECTIONS, read_backup, summarize

type Event = dict[str, Any]
type Listener = Callable[[Event], None]


class BudgetError(Exception):
    """A request that breaks a rule; the message is shown to the user."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


class BudgetStore:
    """Holds and saves all data of one household."""

    def __init__(self, hass: HomeAssistant, entry_id: str, name: str, users: Iterable[str] = ()) -> None:
        # private: file readable by Home Assistant's own system user only
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}", private=True)
        self._listeners: set[Listener] = set()
        self._users = frozenset(users)
        self.household: dict[str, Any] = {"name": name, "mode": "accrual", "variable_enabled": False}
        self.data: dict[str, dict[str, dict[str, Any]]] = {c: {} for c in COLLECTIONS}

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
        for collection in COLLECTIONS:
            self.data[collection] = dict(stored.get(collection, {}))

    async def async_save(self) -> None:
        await self._store.async_save({"household": self.household, **self.data})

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

    @callback
    def async_close(self) -> None:
        """The integration is unloaded: open panels subscribe again on their own."""
        self._send({"type": "closed"})
        self._listeners.clear()

    def snapshot(self) -> dict[str, Any]:
        return {"household": self.household, **{c: list(rows.values()) for c, rows in self.data.items()}}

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
            {"name": n, "is_savings": savings} for n, savings in DEFAULT_EXPENSE_CATEGORIES
        )
        self.data["income_categories"] = rows({"name": n} for n in DEFAULT_INCOME_CATEGORIES)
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
