"""Constants of the family budget."""

from __future__ import annotations

DOMAIN = "family_budget"
VERSION = "0.10.1"

STORAGE_VERSION = 1

# Sidebar panel and static files
PANEL_PATH = "budget"
STATIC_URL = f"/{DOMAIN}_static"
PANEL_URL = f"{STATIC_URL}/family-budget-panel.js"

# Entry option: ids of the Home Assistant users who may see and change the budget
CONF_USERS = "users"

CARD_URL = f"{STATIC_URL}/family-budget-card.js"

# Local time of the daily look at the cancellation deadlines
REMINDER_HOUR = 9
REMINDER_DAYS = (7, 14, 30, 60)

MAX_NAME = 80
MAX_PEOPLE = 10

DEFAULT_EXPENSE_CATEGORIES = (
    ("Wohnen", False),
    ("Lebensmittel", False),
    ("Fahrzeuge", False),
    ("Kinder", False),
    ("Vorsorge", False),
    ("Telekommunikation", False),
    ("Digitales & Abos", False),
    ("Freizeit & Urlaub", False),
    ("Vereine & Sport", False),
    ("Rücklagen & Sparen", True),
    ("Sonstiges", False),
)
DEFAULT_INCOME_CATEGORIES = ("Gehalt", "Kindergeld")
