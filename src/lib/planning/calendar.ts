/**
 * Plain calendar dates ("YYYY-MM-DD", no time zone) and the estimated Indian academic and JEE calendar.
 *
 * Every date here is an ESTIMATE from the usual pattern (CBSE schools, NTA, IIT JEE Advanced): boards and
 * schools differ and agencies announce exact dates each year. Students override them in their plan settings.
 */

export type IsoDate = string;

const toUtc = (d: IsoDate) => {
  const [y, m, day] = d.split("-").map(Number);
  return Date.UTC(y!, m! - 1, day!);
};
const fromUtc = (ms: number): IsoDate => new Date(ms).toISOString().slice(0, 10);

export const addDays = (d: IsoDate, n: number): IsoDate => fromUtc(toUtc(d) + n * 86_400_000);
export const daysBetween = (a: IsoDate, b: IsoDate) => Math.round((toUtc(b) - toUtc(a)) / 86_400_000);
/** 0 = Sunday … 6 = Saturday. */
export const weekday = (d: IsoDate) => new Date(toUtc(d)).getUTCDay();
export const isoDate = (y: number, m: number, d: number): IsoDate => fromUtc(Date.UTC(y, m - 1, d));
export const monthKey = (d: IsoDate) => d.slice(0, 7);
export const inRange = (d: IsoDate, from: IsoDate, to: IsoDate) => d >= from && d <= to;

/** Monday of the week containing `d` (or `d` itself when it is a Monday). */
export function startOfWeek(d: IsoDate): IsoDate {
  return addDays(d, -((weekday(d) + 6) % 7));
}

export function* eachDay(from: IsoDate, to: IsoDate): Generator<IsoDate> {
  for (let d = from; d <= to; d = addDays(d, 1)) yield d;
}

/** The last day of `d`'s month that falls on `day` (e.g. the last Sunday). */
export function lastWeekdayOfMonth(d: IsoDate, day: number): IsoDate {
  const [y, m] = d.split("-").map(Number);
  let last = fromUtc(Date.UTC(y!, m!, 0));
  while (weekday(last) !== day) last = addDays(last, -1);
  return last;
}

/** The n-th `day` (0 = Sunday) of a month, 1-based. */
function nthWeekday(year: number, month: number, day: number, n: number): IsoDate {
  let d = isoDate(year, month, 1);
  while (weekday(d) !== day) d = addDays(d, 1);
  return addDays(d, (n - 1) * 7);
}

export type WindowKind = "school_exam" | "board_exam" | "jee_exam" | "holiday" | "vacation";

/** A span of the year that changes the daily routine. Keys are stable so students can override dates. */
export type CalendarWindow = { key: string; kind: WindowKind; title: string; from: IsoDate; to: IsoDate; estimated: boolean };

/** Diwali (Lakshmi Puja) by year; schools typically close for a few days around it. */
const DIWALI: Record<number, IsoDate> = {
  2025: "2025-10-20",
  2026: "2026-11-08",
  2027: "2027-10-29",
  2028: "2028-10-17",
  2029: "2029-11-05",
  2030: "2030-10-26",
};

/**
 * The calendar from the start of Class 11 to JEE Advanced for students taking JEE Main in January of
 * `targetYear`. School windows are only included for programmes where the student is in school.
 */
export function estimatedCalendar(targetYear: number, options: { class11: boolean; class12: boolean }): CalendarWindow[] {
  const y = targetYear;
  const w = (key: string, kind: WindowKind, title: string, from: IsoDate, to: IsoDate): CalendarWindow => ({ key, kind, title, from, to, estimated: true });
  const out: CalendarWindow[] = [];
  if (options.class11) {
    out.push(
      w("class11-half-yearly", "school_exam", "Class 11 half-yearly exams", isoDate(y - 2, 9, 14), isoDate(y - 2, 9, 26)),
      w("class11-annual", "school_exam", "Class 11 annual exams", isoDate(y - 1, 2, 22), isoDate(y - 1, 3, 10)),
    );
  }
  if (options.class12) {
    out.push(
      w("class12-half-yearly", "school_exam", "Class 12 half-yearly exams", isoDate(y - 1, 9, 14), isoDate(y - 1, 9, 26)),
      w("class12-pre-boards", "school_exam", "Class 12 pre-board exams", isoDate(y - 1, 12, 7), isoDate(y - 1, 12, 19)),
      w("class12-boards", "board_exam", "Class 12 board exams", isoDate(y, 2, 16), isoDate(y, 4, 3)),
    );
  }
  out.push(
    w("jee-main-1", "jee_exam", "JEE Main · session 1", isoDate(y, 1, 21), isoDate(y, 1, 31)),
    w("jee-main-2", "jee_exam", "JEE Main · session 2", isoDate(y, 4, 2), isoDate(y, 4, 9)),
  );
  // JEE Advanced is usually held on a Sunday in the second half of May.
  const advanced = nthWeekday(y, 5, 0, 3);
  out.push(w("jee-advanced", "jee_exam", "JEE Advanced", advanced, advanced));
  for (const year of [y - 2, y - 1]) {
    const diwali = DIWALI[year];
    if (diwali) out.push(w(`diwali-${year}`, "holiday", "Diwali break", addDays(diwali, -2), addDays(diwali, 2)));
    out.push(w(`winter-${year}`, "holiday", "Winter break", isoDate(year, 12, 25), isoDate(year + 1, 1, 1)));
  }
  for (const year of [y - 2, y - 1]) {
    out.push(w(`summer-${year}`, "vacation", "Summer vacation (no school)", isoDate(year, 5, 15), isoDate(year, 6, 30)));
  }
  return out.sort((a, b) => a.from.localeCompare(b.from));
}
