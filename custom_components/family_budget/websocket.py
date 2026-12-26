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

from .const import DOMAIN, MAX_NAME, MAX_PEOPLE
from .logic.backup import BackupError
from .store import BudgetError, BudgetStore

type Connection = websocket_api.ActiveConnection
type Handler = Callable[[Connection, dict[str, Any], BudgetStore], Awaitable[Any]]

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
    for command in (ws_subscribe, ws_start, ws_import):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: Connection, msg: dict[str, Any]) -> None:
    """Sends everything once, then again whenever it was replaced."""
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
        elif event["type"] == "closed":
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
