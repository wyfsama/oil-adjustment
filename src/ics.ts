import type { AdjustmentWindow, CalendarData } from "./types.js";
import { addDays } from "./dates.js";
import type { PriceChangeRecord } from "./prices.js";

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
  changes?: readonly PriceChangeRecord[];
}

function changeLabel(change: PriceChangeRecord | undefined, outcome: AdjustmentWindow["outcome"]): string {
  if (!change) {
    if (outcome === "unchanged") return "公告确认不作调整";
    if (outcome === "adjusted") return "公告确认调整";
    return "未核对公告";
  }
  if (change.direction === "flat") return "不作调整";
  const gas = Math.abs(change.gasolineYuanPerTon);
  return change.direction === "up" ? `汽油上调${gas}元/吨` : `汽油下调${gas}元/吨`;
}

function adviceLine(change: PriceChangeRecord | undefined, windowDate: string): string {
  if (!change) return "窗口结果尚未核对。公告公布前不要凭猜测决定是否提前加油。";
  if (change.direction === "flat") return "本轮不作调整，窗口日前后加油价格一样，按需要加即可。";
  if (change.direction === "up") {
    return `上调在 ${windowDate} 24 时生效。若要按旧价格加油，请在当天 24 时前加完。`;
  }
  return `下调在 ${windowDate} 24 时生效。若要按新价格加油，请等到 ${addDays(windowDate, 1)} 零点以后。`;
}

export function buildIcs(calendar: CalendarData, options: IcsOptions = {}): string {
  const stamp = (options.stamp ?? "2026-12-28T00:00:00Z").replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const changes = new Map((options.changes ?? []).map((c) => [c.window, c]));
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//chinese-oil-adjustment//CN Oil Price Adjustment Windows//ZH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:中国成品油调价与加油提醒",
    "X-WR-TIMEZONE:Asia/Shanghai",
    "X-WR-CALDESC:窗口日下午公布调价结果，新价格在当天 24 时生效。上调宜在 24 时前加油，下调宜在零点后加油。具体升价以当地最高零售限价为准。",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H",
    "X-PUBLISHED-TTL:PT6H",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Shanghai",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0800",
    "TZOFFSETTO:+0800",
    "TZNAME:CST",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];

  for (const w of calendar.windows) {
    const change = changes.get(w.date);
    const label = changeLabel(change, w.outcome);
    const summary = w.outcome === "unverified" ? "成品油调价窗口（待公告）" : `成品油调价：${label}`;
    const desc: string[] = [
      `${w.year} 年第 ${w.round} 个调价窗口。`,
      `窗口日 24 时（${w.effectiveAt}）为公告中的调价生效时间。`,
      `公告结果：${label}。`,
      adviceLine(change, w.date),
    ];
    if (change && change.direction !== "flat") {
      desc.push(`柴油标准品每吨${change.dieselYuanPerTon > 0 ? "上调" : "下调"}${Math.abs(change.dieselYuanPerTon)}元。`);
    }
    if (w.notice) desc.push(`国家发改委公告：${w.notice.title}`);
    else desc.push("尚未找到国家发改委公告，结果待核对。");

    const sequence = w.verified ? (change ? 2 : 1) : 0;
    lines.push(
      "BEGIN:VEVENT",
      `UID:oil-window-${compactDate(w.date)}@chinese-oil-adjustment`,
      `DTSTAMP:${stamp}`,
      `LAST-MODIFIED:${stamp}`,
      `SEQUENCE:${sequence}`,
      `DTSTART;VALUE=DATE:${compactDate(w.date)}`,
      `DTEND;VALUE=DATE:${compactDate(addDays(w.date, 1))}`,
      `SUMMARY:${escapeText(summary)}`,
      `DESCRIPTION:${escapeText(desc.join("\n"))}`,
      "CATEGORIES:成品油调价窗口",
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(summary)}`,
      "TRIGGER:PT16H",
      "END:VALARM",
    );
    if (w.notice) lines.push(`URL:${w.notice.url}`);
    lines.push("END:VEVENT");

    if (change && change.direction !== "flat") {
      const effectiveDate = addDays(w.date, 1);
      const effectiveSummary =
        change.direction === "up" ? "新油价已上调，此后按新价格加油" : "新油价已下调，现在加油更合适";
      lines.push(
        "BEGIN:VEVENT",
        `UID:oil-effective-${compactDate(w.date)}@chinese-oil-adjustment`,
        `DTSTAMP:${stamp}`,
        `LAST-MODIFIED:${stamp}`,
        "SEQUENCE:1",
        `DTSTART;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T000000`,
        `DTEND;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T003000`,
        `SUMMARY:${escapeText(effectiveSummary)}`,
        `DESCRIPTION:${escapeText(`${change.summary}。生效时间：${w.effectiveAt}。`)}`,
        "CATEGORIES:油价生效",
        "TRANSP:TRANSPARENT",
        "END:VEVENT",
      );
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
