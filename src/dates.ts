/** Pure calendar-date helpers. Dates are plain "YYYY-MM-DD" strings in Asia/Shanghai. */

export type DateInput = string | Date;

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

function toUtcMs(iso: string): number {
  const m = DATE_RE.exec(iso);
  if (!m) throw new RangeError(`日期格式应为 YYYY-MM-DD，收到：${JSON.stringify(iso)}`);
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const ms = Date.UTC(y, mo - 1, d);
  const back = new Date(ms);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) {
    throw new RangeError(`无效日期：${iso}`);
  }
  return ms;
}

const shanghaiFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * Normalise a date input to a "YYYY-MM-DD" string.
 * - string: must be "YYYY-MM-DD" (interpreted as a Beijing calendar date)
 * - Date: converted to the calendar date in Asia/Shanghai
 */
export function normalizeDate(input: DateInput): string {
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) throw new RangeError("无效的 Date 对象");
    const parts = shanghaiFormatter.formatToParts(input);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
    return `${get("year")}-${get("month")}-${get("day")}`;
  }
  if (typeof input !== "string") {
    throw new TypeError("日期参数应为 YYYY-MM-DD 字符串或 Date 对象");
  }
  toUtcMs(input);
  return input;
}

export function addDays(iso: string, days: number): string {
  return new Date(toUtcMs(iso) + days * DAY_MS).toISOString().slice(0, 10);
}

/** 0 = Sunday ... 6 = Saturday */
export function weekday(iso: string): number {
  return new Date(toUtcMs(iso)).getUTCDay();
}

/** The day after `iso`, at 00:00 Beijing time, i.e. the "24时" of `iso`. */
export function nextMidnightBeijing(iso: string): string {
  return `${addDays(iso, 1)}T00:00:00+08:00`;
}

export function expandRange(range: readonly string[]): string[] {
  if (range.length < 1 || range.length > 2) throw new Error(`日期区间应为 1 或 2 个日期：${JSON.stringify(range)}`);
  const start = range[0]!;
  const end = range[1] ?? start;
  if (end < start) throw new Error(`日期区间结束早于开始：${JSON.stringify(range)}`);
  const out: string[] = [];
  for (let cur = start; cur <= end; cur = addDays(cur, 1)) out.push(cur);
  return out;
}
