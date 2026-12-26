import { svg, type SVGTemplateResult } from "lit";
export {
  mdiArrowRight,
  mdiCashPlus,
  mdiChartBar,
  mdiCalendarClock,
  mdiCheckCircle,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClose,
  mdiCog,
  mdiContentCut,
  mdiDelete,
  mdiDownload,
  mdiFileUpload,
  mdiLock,
  mdiPlus,
  mdiReceiptText,
  mdiScaleBalance,
} from "@mdi/js";

/** Material Design icon as inline SVG – works inside and outside Home Assistant. */
export const icon = (path: string): SVGTemplateResult =>
  svg`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${path}></path></svg>`;
