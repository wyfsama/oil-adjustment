/** Pure calendar-date helpers. Dates are plain "YYYY-MM-DD" strings in Asia/Shanghai. */
export type DateInput = string | Date;
/**
 * Normalise a date input to a "YYYY-MM-DD" string.
 * - string: must be "YYYY-MM-DD" (interpreted as a Beijing calendar date)
 * - Date: converted to the calendar date in Asia/Shanghai
 */
export declare function normalizeDate(input: DateInput): string;
export declare function addDays(iso: string, days: number): string;
/** 0 = Sunday ... 6 = Saturday */
export declare function weekday(iso: string): number;
/** The day after `iso`, at 00:00 Beijing time, i.e. the "24时" of `iso`. */
export declare function nextMidnightBeijing(iso: string): string;
export declare function expandRange(range: readonly string[]): string[];
