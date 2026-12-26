import { define } from "../shared/define.ts";
import { DataView } from "./data-view.ts";
import { FamilyBudgetPanel } from "./family-budget-panel.ts";
import { ImportCard } from "./import-card.ts";
import { OverviewView } from "./overview-view.ts";
import { SetupView } from "./setup-view.ts";

define("fb-import-card", ImportCard);
define("fb-setup-view", SetupView);
define("fb-overview-view", OverviewView);
define("fb-data-view", DataView);
define("family-budget-panel", FamilyBudgetPanel);
console.info(`Familienbudget ${__VERSION__}`);
