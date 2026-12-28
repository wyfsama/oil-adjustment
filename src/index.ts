import calendarJson from "../data/calendar.json";
import type { AdjustmentWindow, CalendarData, DateInput } from "./types.js";
import { normalizeDate } from "./dates.js";

const calendar = calendarJson as unknown as CalendarData;
const windows: readonly AdjustmentWindow[] = calendar.windows;
const byDate = new Map<string, AdjustmentWindow>(windows.map((w) => [w.date, w]));

function clone(w: AdjustmentWindow): AdjustmentWindow {
  return {
    ...w,
    notice: w.notice ? { ...w.notice } : null,
    ...(w.relatedNotices ? { relatedNotices: w.relatedNotices.map((n) => ({ ...n })) } : {}),
  };
}

/**
 * 某天是不是成品油调价窗口。
 * 窗口日只表示这一天是调价窗口，不表示当天一定涨价或降价。
 */
export function isAdjustmentWindow(date: DateInput): boolean {
  return byDate.has(normalizeDate(date));
}

/**
 * 当天或之后最近的一个调价窗口（如果当天本身是窗口，返回当天）。
 * 超出数据覆盖范围时返回 null。
 */
export function nextAdjustmentWindow(date: DateInput): AdjustmentWindow | null {
  const iso = normalizeDate(date);
  for (const w of windows) {
    if (w.date >= iso) return clone(w);
  }
  return null;
}

/**
 * 当天之前最近的一个调价窗口（不含当天）。超出覆盖范围时返回 null。
 */
export function previousAdjustmentWindow(date: DateInput): AdjustmentWindow | null {
  const iso = normalizeDate(date);
  for (let i = windows.length - 1; i >= 0; i -= 1) {
    const w = windows[i]!;
    if (w.date < iso) return clone(w);
  }
  return null;
}

/**
 * 某个窗口的详情：公告是调整还是不作调整、是否已核对、发改委公告链接。
 * 如果这一天不是调价窗口，返回 null。
 */
export function getWindowDetail(date: DateInput): AdjustmentWindow | null {
  const w = byDate.get(normalizeDate(date));
  return w ? clone(w) : null;
}

/** 列出全部调价窗口，可按年份筛选。 */
export function listAdjustmentWindows(year?: number): AdjustmentWindow[] {
  return windows.filter((w) => year === undefined || w.year === year).map(clone);
}

/** 完整的日历数据（含规则说明和数据来源）。 */
export function getCalendar(): CalendarData {
  return JSON.parse(JSON.stringify(calendar)) as CalendarData;
}

export { adviseRefuel } from "./advice.js";
export type { AdviceAction, RefuelAdvice } from "./advice.js";
export {
  getNationalAdjustment,
  getRetailPrice,
  getRetailTable,
  listNationalAdjustments,
  listProvinces,
  yuanFromCents,
} from "./prices.js";
export type { FuelGrade, PriceChangeRecord, ProvincePrice, RetailPriceTable } from "./prices.js";
export { parseNationalAdjustment } from "./notice-parse.js";
export type { NationalAdjustment, PriceDirection } from "./notice-parse.js";

export type {
  AdjustmentWindow,
  CalendarData,
  CalendarSource,
  DateInput,
  NoticeRef,
  WindowOutcome,
} from "./types.js";

export default {
  isAdjustmentWindow,
  nextAdjustmentWindow,
  previousAdjustmentWindow,
  getWindowDetail,
  listAdjustmentWindows,
  getCalendar,
};
