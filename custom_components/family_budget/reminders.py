"""Tells the chosen phones when a contract has to be cancelled soon."""

from __future__ import annotations

from datetime import datetime
import logging

from homeassistant.core import CALLBACK_TYPE, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

from .const import DOMAIN, PANEL_PATH, REMINDER_HOUR
from .logic.deadlines import Reminder, due_reminders
from .store import BudgetStore

_LOGGER = logging.getLogger(__name__)

# Send to everybody or nowhere in particular
_NOT_A_RECIPIENT = ("notify", "send_message", "persistent_notification")


def recipients(hass: HomeAssistant) -> list[dict[str, str]]:
    """Phones and other notify actions, phones first."""
    actions = [a for a in hass.services.async_services_for_domain("notify") if a not in _NOT_A_RECIPIENT]
    return [
        {"action": f"notify.{a}", "name": a.removeprefix("mobile_app_").replace("_", " ").title()}
        for a in sorted(actions, key=lambda a: (not a.startswith("mobile_app_"), a))
    ]


async def async_send(hass: HomeAssistant, actions: list[str], title: str, message: str) -> list[str]:
    """Sends to all recipients; returns those it failed for."""
    failed = []
    for action in actions:
        domain, _, name = action.partition(".")
        try:
            await hass.services.async_call(
                domain,
                name,
                {
                    "title": title,
                    "message": message,
                    # url: iPhone, clickAction: Android
                    "data": {"tag": DOMAIN, "url": f"/{PANEL_PATH}", "clickAction": f"/{PANEL_PATH}"},
                },
                blocking=True,
            )
        except (HomeAssistantError, ValueError) as err:
            # No names of contracts in the log
            _LOGGER.warning("Benachrichtigung über %s fehlgeschlagen: %s", action, err)
            failed.append(action)
    return failed


def _line(reminder: Reminder) -> str:
    left = {0: "heute letzter Tag", 1: "noch 1 Tag"}.get(reminder.days, f"noch {reminder.days} Tage")
    return f"{reminder.expense['description']}: kündbar bis {reminder.deadline:%d.%m.%Y} ({left})"


async def async_remind(hass: HomeAssistant, store: BudgetStore) -> None:
    """One message for everything that is new today. If nobody could be reached, it is tried again tomorrow."""
    actions = store.reminders["recipients"]
    if not actions:
        return
    expenses = [*store.data["monthly_expenses"].values(), *store.data["periodic_expenses"].values()]
    due = due_reminders(expenses, store.reminded, store.reminders["days"], dt_util.now().date())
    if not due:
        return
    title = "Kündigungsfrist läuft ab" if len(due) == 1 else f"{len(due)} Kündigungsfristen laufen ab"
    failed = await async_send(hass, actions, title, "\n".join(_line(r) for r in due))
    if len(failed) < len(actions):
        store.async_mark_reminded({r.expense["id"]: r.mark for r in due})


def async_schedule(hass: HomeAssistant, store: BudgetStore) -> CALLBACK_TYPE:
    async def check(_now: datetime) -> None:
        await async_remind(hass, store)

    return async_track_time_change(hass, check, hour=REMINDER_HOUR, minute=0, second=0)
