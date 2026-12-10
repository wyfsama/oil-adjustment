import { addDays, expandRange, weekday } from "./dates.js";

export interface HolidayDay {
  name: string;
  type: "holiday" | "workingday";
  range: string[];
}

export interface HolidayCalendar {
  holidays: Set<string>;
  workingDays: Set<string>;
}

export function buildHolidayCalendar(files: ReadonlyArray<{ days: HolidayDay[] }>): HolidayCalendar {
  const holidays = new Set<string>();
  const workingDays = new Set<string>();
  for (const file of files) {
    for (const item of file.days) {
      const target = item.type === "workingday" ? workingDays : holidays;
      for (const d of expandRange(item.range)) target.add(d);
    }
  }
  for (const d of holidays) {
    if (workingDays.has(d)) throw new Error(`同一天既是放假又是调休上班：${d}`);
  }
  return { holidays, workingDays };
}

/** 工作日 = 国务院调休上班日，或（周一至周五且不是法定放假日）。 */
export function isWorkday(iso: string, cal: HolidayCalendar): boolean {
  if (cal.workingDays.has(iso)) return true;
  if (cal.holidays.has(iso)) return false;
  const w = weekday(iso);
  return w >= 1 && w <= 5;
}

/**
 * 下一个调价窗口：从上一窗口的次日开始数，数满 10 个工作日的那一天。
 * 依据：《石油价格管理办法》第六条“汽、柴油价格根据国际市场原油价格变化每10个工作日调整一次”。
 */
export function nextWindowAfter(previousWindow: string, cal: HolidayCalendar, workingDaysPerWindow = 10): string {
  let counted = 0;
  let cur = previousWindow;
  while (counted < workingDaysPerWindow) {
    cur = addDays(cur, 1);
    if (isWorkday(cur, cal)) counted += 1;
  }
  return cur;
}

/** Derive all windows in [firstYear, lastYear], starting from an anchor window before firstYear. */
export function deriveWindows(
  anchorPreviousWindow: string,
  firstYear: number,
  lastYear: number,
  cal: HolidayCalendar,
): string[] {
  const out: string[] = [];
  let cur = anchorPreviousWindow;
  for (;;) {
    cur = nextWindowAfter(cur, cal);
    const y = Number(cur.slice(0, 4));
    if (y > lastYear) break;
    if (y >= firstYear) out.push(cur);
  }
  return out;
}
