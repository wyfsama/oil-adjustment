export interface HolidayDay {
    name: string;
    type: "holiday" | "workingday";
    range: string[];
}
export interface HolidayCalendar {
    holidays: Set<string>;
    workingDays: Set<string>;
}
export declare function buildHolidayCalendar(files: ReadonlyArray<{
    days: HolidayDay[];
}>): HolidayCalendar;
/** 工作日 = 国务院调休上班日，或（周一至周五且不是法定放假日）。 */
export declare function isWorkday(iso: string, cal: HolidayCalendar): boolean;
/**
 * 下一个调价窗口：从上一窗口的次日开始数，数满 10 个工作日的那一天。
 * 依据：《石油价格管理办法》第六条“汽、柴油价格根据国际市场原油价格变化每10个工作日调整一次”。
 */
export declare function nextWindowAfter(previousWindow: string, cal: HolidayCalendar, workingDaysPerWindow?: number): string;
/** Derive all windows in [firstYear, lastYear], starting from an anchor window before firstYear. */
export declare function deriveWindows(anchorPreviousWindow: string, firstYear: number, lastYear: number, cal: HolidayCalendar): string[];
