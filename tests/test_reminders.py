"""Cancellation deadlines and who is told about them."""

from __future__ import annotations

from datetime import date, datetime, timedelta
import json
import pathlib

import pytest
from pytest_homeassistant_custom_component.common import async_fire_time_changed, async_mock_service

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.family_budget.logic.deadlines import cancellation_deadline, due_reminders
from custom_components.family_budget.reminders import async_remind

from .test_integration import _call

CASES = json.loads((pathlib.Path(__file__).parent / "fixtures" / "deadlines.json").read_text())
PHONE = "notify.mobile_app_phone"


@pytest.mark.parametrize("case", CASES)
def test_deadline(case) -> None:
    result = cancellation_deadline(case["expense"], date.fromisoformat(case["today"]))
    assert (result and result.isoformat()) == case["deadline"]


def test_reminds_once_ahead_and_once_shortly_before() -> None:
    expense = {"id": "x", "notice_period_days": 30, "renewal_date": "2027-03-31", "valid_until": None}  # 1 March
    reminded: dict = {}
    days = []
    for offset in range(40):
        today = date(2027, 1, 25) + timedelta(days=offset)
        for reminder in due_reminders([expense], reminded, 14, today):
            days.append(reminder.days)
            reminded["x"] = reminder.mark
    assert days == [14, 3]
    # The year after it starts again
    assert due_reminders([expense], reminded, 14, date(2028, 2, 20))


async def _setup(hass, entry, client, freezer) -> None:
    await hass.config.async_set_time_zone("Europe/Berlin")
    # The rent in the backup has 90 days' notice; let it renew so that the deadline is 10 days ahead
    freezer.move_to(datetime(2026, 10, 1, 8, 0, tzinfo=dt_util.get_default_time_zone()))
    # The timer was set in real time; start it again in the frozen one
    assert await hass.config_entries.async_reload(entry.entry_id)
    item = {"id": "m1", "category_id": "c1", "person_id": "p1", "kind": "shared", "amount": 900,
            "description": "Miete", "notice_period_days": 90, "renewal_date": "2027-01-09"}
    assert (await _call(client, "save", collection="monthly_expenses", item=item))[0]["success"]


async def test_daily_message(hass, entry, client, freezer) -> None:
    calls = async_mock_service(hass, "notify", "mobile_app_phone")
    await _setup(hass, entry, client, freezer)
    options = (await _call(client, "reminders"))[0]["result"]
    assert options == {"recipients": [], "days": 14, "options": [{"action": PHONE, "name": "Phone"}]}

    async def at(day: int, hour: int) -> None:
        moment = datetime(2026, 10, day, hour, 0, 1, tzinfo=dt_util.get_default_time_zone())
        freezer.move_to(moment)
        async_fire_time_changed(hass, moment)
        await hass.async_block_till_done()

    await at(1, 9)
    assert calls == []  # nobody chosen yet
    assert (await _call(client, "reminders/set", recipients=[PHONE], days=14))[0]["success"]
    await at(1, 10)
    assert calls == []
    await at(2, 9)
    assert len(calls) == 1
    assert calls[0].data["message"] == "Miete: kündbar bis 11.10.2026 (noch 9 Tage)"
    assert calls[0].data["data"]["url"] == "/budget"
    assert "900" not in str(calls[0].data)
    await at(3, 9)
    assert len(calls) == 1

    # Remembered across a restart
    assert await hass.config_entries.async_reload(entry.entry_id)
    await at(4, 9)
    assert len(calls) == 1
    await at(8, 9)
    assert len(calls) == 2


async def test_failed_message_is_repeated(hass, entry, client, freezer) -> None:
    await _setup(hass, entry, client, freezer)
    sent = []

    async def broken(call) -> None:
        if len(sent) == 0:
            sent.append("failed")
            raise HomeAssistantError("offline")
        sent.append(call.data["title"])

    hass.services.async_register("notify", "mobile_app_phone", broken)
    await _call(client, "reminders/set", recipients=[PHONE], days=30)
    await async_remind(hass, entry.runtime_data)
    assert entry.runtime_data.reminded == {}
    await async_remind(hass, entry.runtime_data)
    assert sent == ["failed", "Kündigungsfrist läuft ab"]
    assert list(entry.runtime_data.reminded) == ["m1"]


async def test_recipients(hass, entry, client, backup) -> None:
    calls = async_mock_service(hass, "notify", "mobile_app_phone")
    async_mock_service(hass, "notify", "notify")
    assert (await _call(client, "reminders/set", recipients=["light.turn_on"], days=14))[0]["error"]["code"] == "not_found"
    assert (await _call(client, "reminders/set", recipients=["notify.notify"], days=14))[0]["error"]["code"] == "not_found"
    assert (await _call(client, "reminders/test"))[0]["error"]["code"] == "no_recipients"
    await _call(client, "reminders/set", recipients=[PHONE], days=7)
    assert (await _call(client, "reminders/test"))[0]["success"]
    assert len(calls) == 1

    # An import replaces the household's data, not where this Home Assistant sends messages
    _, events = await _call(client, "import", backup=backup, replace=True)
    assert "reminders" not in events[0]["data"]
    assert entry.runtime_data.reminders == {"recipients": [PHONE], "days": 7}

    # A phone that is gone can still be removed, and is reported by the test
    hass.services.async_remove("notify", "mobile_app_phone")
    assert (await _call(client, "reminders"))[0]["result"]["options"] == [{"action": PHONE, "name": PHONE}]
    assert (await _call(client, "reminders/test"))[0]["error"]["code"] == "not_sent"
    assert (await _call(client, "reminders/set", recipients=[], days=7))[0]["success"]
