"""WebSocket interface of the panel.

Every command, reading included, is open only to the Home Assistant users chosen in the
integration's options. Administrators are not let in automatically.
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, MAX_NAME, MAX_PEOPLE, REMINDER_DAYS
from .logic.backup import MODES, PARTS, BackupError
from .reminders import async_send, recipients
from .store import EDITABLE, MASTER, BudgetError, BudgetStore

type Connection = websocket_api.ActiveConnection
type Handler = Callable[[Connection, dict[str, Any], BudgetStore], Awaitable[Any]]

ID = vol.All(str, vol.Length(min=1, max=64))
# Months are stored as their first day
MONTH = vol.All(str, vol.Match(r"^\d{4}-(0[1-9]|1[0-2])-01$"))
MAX_INCOME_ENTRIES = 2000
MAX_ASSIGNED = 2000

NAME = vol.All(str, vol.Strip, vol.Length(min=1, max=MAX_NAME))


def get_store(hass: HomeAssistant) -> BudgetStore | None:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data
    return None


def _open_store(hass: HomeAssistant, connection: Connection) -> BudgetStore:
    """The one gate in front of the data."""
    store = get_store(hass)
    if store is None:
        raise BudgetError("not_loaded", "Das Familienbudget ist nicht geladen")
    if not store.may_access(connection.user.id):
        raise BudgetError("unauthorized", "Dieses Konto hat keinen Zugriff auf das Familienbudget")
    return store


def with_store(handler: Handler) -> Callable[..., Awaitable[None]]:
    """Checks access, runs the handler and turns rule violations into error replies."""

    @wraps(handler)
    async def wrapper(hass: HomeAssistant, connection: Connection, msg: dict[str, Any]) -> None:
        try:
            result = await handler(connection, msg, _open_store(hass, connection))
        except BudgetError as err:
            connection.send_error(msg["id"], err.code, str(err))
        except BackupError as err:
            connection.send_error(msg["id"], "invalid_backup", str(err))
        else:
            connection.send_result(msg["id"], result)

    return wrapper


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    for command in (
        ws_subscribe,
        ws_start,
        ws_import,
        ws_save,
        ws_delete,
        ws_assign_payment,
        ws_income,
        ws_settle,
        ws_unsettle,
        ws_household,
        ws_master_save,
        ws_master_delete,
        ws_reminders,
        ws_reminders_set,
        ws_reminders_test,
    ):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: Connection, msg: dict[str, Any]) -> None:
    """Sends everything once, then every change as it happens."""
    try:
        store = _open_store(hass, connection)
    except BudgetError as err:
        connection.send_error(msg["id"], err.code, str(err))
        return

    def send(event: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], event))

    @callback
    def forward(event: dict[str, Any]) -> None:
        # Access may have been withdrawn while the panel is open
        if not store.may_access(connection.user.id):
            if unsubscribe := connection.subscriptions.pop(msg["id"], None):
                unsubscribe()
            send({"type": "denied"})
        elif event["type"] == "snapshot":
            send({"type": "snapshot", "data": store.snapshot()})
        elif event["type"] in ("change", "household", "closed"):
            send(event)

    connection.subscriptions[msg["id"]] = store.async_listen(forward)
    connection.send_result(msg["id"])
    send({"type": "snapshot", "data": store.snapshot()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/start",
        vol.Required("people"): vol.All([NAME], vol.Length(min=1, max=MAX_PEOPLE)),
    }
)
@websocket_api.async_response
@with_store
async def ws_start(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    await store.async_start(msg["people"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import",
        vol.Required("backup"): dict,
        vol.Optional("dry_run", default=False): bool,
        vol.Optional("replace", default=False): bool,
    }
)
@websocket_api.async_response
@with_store
async def ws_import(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> dict[str, Any]:
    return await store.async_import(msg["backup"], dry_run=msg["dry_run"], replace=msg["replace"])


# ─── Entries ───────────────────────────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save",
        vol.Required("collection"): vol.In(EDITABLE),
        # The fields are checked by the store, with the same rules as an import
        vol.Required("item"): vol.Schema({vol.Optional("id"): ID}, extra=vol.ALLOW_EXTRA),
        vol.Optional("restore", default=False): bool,
    }
)
@websocket_api.async_response
@with_store
async def ws_save(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> dict[str, Any]:
    return store.async_save_item(msg["collection"], msg["item"], restore=msg["restore"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/delete",
        vol.Required("collection"): vol.In(EDITABLE),
        vol.Required("item_id"): ID,
    }
)
@websocket_api.async_response
@with_store
async def ws_delete(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_delete_item(msg["collection"], msg["item_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/assign_payment",
        vol.Required("item_ids"): vol.All([ID], vol.Length(min=1, max=MAX_ASSIGNED)),
        vol.Required("method_id"): vol.Any(None, ID),
    }
)
@websocket_api.async_response
@with_store
async def ws_assign_payment(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_assign_payment(msg["item_ids"], msg["method_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/income",
        vol.Required("entries"): vol.All([dict], vol.Length(min=1, max=MAX_INCOME_ENTRIES)),
    }
)
@websocket_api.async_response
@with_store
async def ws_income(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_set_income(msg["entries"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/settle",
        vol.Required("month"): MONTH,
        vol.Required("part"): vol.In(PARTS),
        vol.Required("amount"): vol.Any(int, float),
        # Both empty when nothing had to be paid or more than two people were involved
        vol.Optional("payer_id", default=None): vol.Any(None, ID),
        vol.Optional("recipient_id", default=None): vol.Any(None, ID),
    }
)
@websocket_api.async_response
@with_store
async def ws_settle(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_settle({key: msg[key] for key in ("month", "part", "amount", "payer_id", "recipient_id")})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/unsettle",
        vol.Required("month"): MONTH,
        vol.Required("part"): vol.In(PARTS),
    }
)
@websocket_api.async_response
@with_store
async def ws_unsettle(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_unsettle(msg["month"], msg["part"])


# ─── People, categories, household ─────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/household",
        vol.Optional("name"): NAME,
        vol.Optional("mode"): vol.In(MODES),
        vol.Optional("variable_enabled"): bool,
    }
)
@websocket_api.async_response
@with_store
async def ws_household(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_set_household({key: msg[key] for key in ("name", "mode", "variable_enabled") if key in msg})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/master/save",
        vol.Required("collection"): vol.In(MASTER),
        vol.Required("item"): {
            vol.Optional("id"): ID,
            vol.Optional("name"): NAME,
            vol.Optional("is_savings"): bool,
            vol.Optional("limit"): vol.Any(None, int, float),
            vol.Optional("via"): vol.Any(None, ID),
            vol.Optional("person_id"): vol.Any(None, ID),
        },
    }
)
@websocket_api.async_response
@with_store
async def ws_master_save(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> dict[str, Any]:
    return store.async_save_master(msg["collection"], msg["item"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/master/delete",
        vol.Required("collection"): vol.In(MASTER),
        vol.Required("item_id"): ID,
        vol.Optional("target_id", default=None): vol.Any(None, ID),
        vol.Optional("discard_income", default=False): bool,
    }
)
@websocket_api.async_response
@with_store
async def ws_master_delete(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    store.async_delete_master(msg["collection"], msg["item_id"], msg["target_id"], msg["discard_income"])


# ─── Reminders ─────────────────────────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/reminders"})
@websocket_api.async_response
@with_store
async def ws_reminders(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> dict[str, Any]:
    """The setting and what can be chosen. A chosen phone that is gone stays visible, so it can be removed."""
    options = recipients(store.hass)
    known = {o["action"] for o in options}
    options += [{"action": a, "name": a} for a in store.reminders["recipients"] if a not in known]
    return {**store.reminders, "options": options}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/reminders/set",
        vol.Required("recipients"): vol.All([str], vol.Length(max=20)),
        vol.Required("days"): vol.In(REMINDER_DAYS),
    }
)
@websocket_api.async_response
@with_store
async def ws_reminders_set(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    allowed = {o["action"] for o in recipients(store.hass)} | set(store.reminders["recipients"])
    if not set(msg["recipients"]) <= allowed:
        raise BudgetError("not_found", "Diesen Empfänger gibt es nicht")
    store.async_set_reminders(msg["recipients"], msg["days"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/reminders/test"})
@websocket_api.async_response
@with_store
async def ws_reminders_test(connection: Connection, msg: dict[str, Any], store: BudgetStore) -> None:
    actions = store.reminders["recipients"]
    if not actions:
        raise BudgetError("no_recipients", "Es ist kein Empfänger ausgewählt")
    failed = await async_send(store.hass, actions, "Familienbudget", "Testnachricht: Hinweise kommen hier an.")
    if failed:
        raise BudgetError("not_sent", f"Nicht zugestellt an: {', '.join(failed)}")
