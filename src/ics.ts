import type { AdjustmentWindow, CalendarData } from "./types.js";
import { addDays } from "./dates.js";

const OUTCOME_LABEL: Record<AdjustmentWindow["outcome"], string> = {
  adjusted: "公告确认调整",
  unchanged: "公告确认不作调整",
  unverified: "未核对公告",
};

const CATEGORY: Record<AdjustmentWindow["outcome"], string> = {
  adjusted: "成品油调价窗口,公告确认调整",
  unchanged: "成品油调价窗口,公告确认不作调整",
  unverified: "成品油调价窗口,未核对公告",
};

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 octets (RFC 5545 §3.1). */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const size = encoder.encode(ch).length;
    if (bytes + size > limit) {
      out.push(current);
      current = " " + ch;
      bytes = 1 + size;
      limit = 75;
    } else {
      current += ch;
      bytes += size;
    }
  }
  out.push(current);
  return out.join("\r\n");
}

function compactDate(iso: string): string {
  return iso.replace(/-/g, "");
}

export interface IcsOptions {
  /** DTSTAMP, e.g. "2026-12-10T06:00:00Z". Defaults to a fixed value so builds are reproducible. */
  stamp?: string;
}

export function buildIcs(calendar: CalendarData, options: IcsOptions = {}): string {
  const stamp = (options.stamp ?? "2026-12-10T00:00:00Z").replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//chinese-oil-adjustment//CN Oil Price Adjustment Windows//ZH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:中国成品油调价窗口",
    "X-WR-TIMEZONE:Asia/Shanghai",
    "X-WR-CALDESC:国内成品油每 10 个工作日一个调价窗口。窗口日不代表一定涨价或降价，是否调整以国家发改委公告为准。",
  ];
  for (const w of calendar.windows) {
    const label = OUTCOME_LABEL[w.outcome];
    const summary =
      w.outcome === "unverified" ? "成品油调价窗口（未核对公告）" : `成品油调价窗口（${label}）`;
    const desc: string[] = [
      `${w.year} 年第 ${w.round} 个调价窗口。`,
      `窗口日 24 时（${w.effectiveAt}）为公告中的调价生效时间。`,
      `公告结果：${label}。`,
    ];
    if (w.notice) desc.push(`国家发改委公告：${w.notice.title}`);
    else desc.push("尚未找到国家发改委公告，结果待核对。");
    lines.push(
      "BEGIN:VEVENT",
      `UID:oil-window-${compactDate(w.date)}@chinese-oil-adjustment`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compactDate(w.date)}`,
      `DTEND;VALUE=DATE:${compactDate(addDays(w.date, 1))}`,
      `SUMMARY:${escapeText(summary)}`,
      `DESCRIPTION:${escapeText(desc.join("\n"))}`,
      `CATEGORIES:${CATEGORY[w.outcome]}`,
      "TRANSP:TRANSPARENT",
    );
    if (w.notice) lines.push(`URL:${w.notice.url}`);
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
