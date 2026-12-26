"""When a contract has to be cancelled. Same rules as frontend/src/lib/calculations.ts (see tests/fixtures/deadlines.json)."""

from __future__ import annotations

import calendar
from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date, timedelta
from typing import Any

type Row = dict[str, Any]

# Days before the deadline of the second and last reminder
LAST_CALL = 3


def add_months(start: date, months: int) -> date:
    """The 31st becomes the last day of shorter months."""
    year, month = divmod(start.year * 12 + start.month - 1 + months, 12)
    return date(year, month + 1, min(start.day, calendar.monthrange(year, month + 1)[1]))


def next_date(first: date, interval: int, since: date) -> date:
    """First repetition on or after `since`, always counted from the original date."""
    n = ((since.year - first.year) * 12 + since.month - first.month) // interval
    while (day := add_months(first, n * interval)) < since:
        n += 1
    return day


def cancellation_deadline(expense: Row, today: date) -> date | None:
    """Last day to cancel, counted back from the renewal or else from the next due date."""
    if not expense["notice_period_days"]:
        return None
    if expense["renewal_date"]:
        renewal = date.fromisoformat(expense["renewal_date"])
        if renewal < today:
            renewal = next_date(renewal, 12, today)
    elif expense.get("interval_months"):
        renewal = next_date(date.fromisoformat(expense["due_date"]), expense["interval_months"], today)
    else:
        return None
    # Already ends before it would renew: nothing left to cancel
    if expense["valid_until"] and date.fromisoformat(expense["valid_until"]) <= renewal:
        return None
    return renewal - timedelta(days=expense["notice_period_days"])


@dataclass
class Reminder:
    expense: Row
    deadline: date
    days: int
    # What is remembered so that nobody is told twice
    mark: Row


def due_reminders(expenses: Iterable[Row], reminded: dict[str, Row], lead: int, today: date) -> list[Reminder]:
    """Contracts to remind of today: once `lead` days ahead and once more shortly before the deadline."""
    result = []
    for expense in expenses:
        deadline = cancellation_deadline(expense, today)
        if deadline is None:
            continue
        days = (deadline - today).days
        if not 0 <= days <= lead:
            continue
        mark = {"deadline": deadline.isoformat(), "last_call": days <= LAST_CALL}
        known = reminded.get(expense["id"])
        if known and known["deadline"] == mark["deadline"] and (known["last_call"] or not mark["last_call"]):
            continue
        result.append(Reminder(expense, deadline, days, mark))
    return sorted(result, key=lambda r: r.deadline)
