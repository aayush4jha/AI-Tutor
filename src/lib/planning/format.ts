import type { IsoDate } from "./calendar";

const at = (d: IsoDate) => new Date(`${d}T00:00:00Z`);
const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...options });
const dayFmt = fmt({ weekday: "short", day: "numeric", month: "short" });
const longFmt = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortFmt = fmt({ day: "numeric", month: "short", year: "numeric" });
const monthFmt = fmt({ month: "long", year: "numeric" });
const monthShortFmt = fmt({ month: "short" });

/** "Mon, 3 May" */
export const formatDay = (d: IsoDate) => dayFmt.format(at(d));
/** "Monday, 3 May 2027" */
export const formatLongDay = (d: IsoDate) => longFmt.format(at(d));
/** "3 May 2027" */
export const formatPlanDate = (d: IsoDate) => shortFmt.format(at(d));
/** "May 2027" from "2027-05" or a date */
export const formatMonth = (d: string) => monthFmt.format(at(d.length === 7 ? `${d}-01` : d));
export const formatMonthShort = (d: string) => monthShortFmt.format(at(d.length === 7 ? `${d}-01` : d));
export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
