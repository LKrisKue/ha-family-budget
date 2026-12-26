import { svg, type SVGTemplateResult } from "lit";
export {
  mdiArrowRight,
  mdiCalendarClock,
  mdiCheckCircle,
  mdiChevronLeft,
  mdiChevronRight,
  mdiContentCut,
  mdiDownload,
  mdiFileUpload,
  mdiLock,
  mdiPlus,
} from "@mdi/js";

/** Material Design icon as inline SVG – works inside and outside Home Assistant. */
export const icon = (path: string): SVGTemplateResult =>
  svg`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${path}></path></svg>`;
