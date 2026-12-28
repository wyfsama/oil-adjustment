import type { AdjustmentWindow, CalendarData, DateInput } from "./types.js";
/**
 * 某天是不是成品油调价窗口。
 * 窗口日只表示这一天是调价窗口，不表示当天一定涨价或降价。
 */
export declare function isAdjustmentWindow(date: DateInput): boolean;
/**
 * 当天或之后最近的一个调价窗口（如果当天本身是窗口，返回当天）。
 * 超出数据覆盖范围时返回 null。
 */
export declare function nextAdjustmentWindow(date: DateInput): AdjustmentWindow | null;
/**
 * 当天之前最近的一个调价窗口（不含当天）。超出覆盖范围时返回 null。
 */
export declare function previousAdjustmentWindow(date: DateInput): AdjustmentWindow | null;
/**
 * 某个窗口的详情：公告是调整还是不作调整、是否已核对、发改委公告链接。
 * 如果这一天不是调价窗口，返回 null。
 */
export declare function getWindowDetail(date: DateInput): AdjustmentWindow | null;
/** 列出全部调价窗口，可按年份筛选。 */
export declare function listAdjustmentWindows(year?: number): AdjustmentWindow[];
/** 完整的日历数据（含规则说明和数据来源）。 */
export declare function getCalendar(): CalendarData;
export { adviseRefuel } from "./advice.js";
export type { AdviceAction, RefuelAdvice } from "./advice.js";
export { getNationalAdjustment, getRetailPrice, getRetailTable, listNationalAdjustments, listProvinces, yuanFromCents, } from "./prices.js";
export type { FuelGrade, PriceChangeRecord, ProvincePrice, RetailPriceTable } from "./prices.js";
export { parseNationalAdjustment } from "./notice-parse.js";
export type { NationalAdjustment, PriceDirection } from "./notice-parse.js";
export type { AdjustmentWindow, CalendarData, CalendarSource, DateInput, NoticeRef, WindowOutcome, } from "./types.js";
declare const _default: {
    isAdjustmentWindow: typeof isAdjustmentWindow;
    nextAdjustmentWindow: typeof nextAdjustmentWindow;
    previousAdjustmentWindow: typeof previousAdjustmentWindow;
    getWindowDetail: typeof getWindowDetail;
    listAdjustmentWindows: typeof listAdjustmentWindows;
    getCalendar: typeof getCalendar;
};
export default _default;
