import type { AdjustmentWindow, CalendarData } from "./types.js";
import { addDays } from "./dates.js";
import {
  getRetailTable,
  yuanFromCents,
  type PriceChangeRecord,
  type ProvincePrice,
  type RetailPriceTable,
} from "./prices.js";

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
  /** 最近一轮已生效的各地最高零售限价。默认读取 data/retail-prices.json。 */
  retail?: RetailPriceTable;
  /** 只写入该省价格。省略时写全国调价提醒。 */
  provinceId?: string;
}

/** 把 YYYY-MM-DD 写成 2026年12月25日。 */
export function formatChineseDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${Number(year)}年${Number(month)}月${Number(day)}日`;
}

/** 窗口日 24 时，也就是次日 0 时。 */
export function formatEffectiveTime(windowDate: string): string {
  return `${formatChineseDate(windowDate)} 24时（北京时间，即 ${formatChineseDate(addDays(windowDate, 1))} 0时）`;
}

function priceText(province: ProvincePrice, previous = false): string {
  const cents = previous ? province.previousCentsPerLiter : province.centsPerLiter;
  if (!cents) return "";
  const zone = province.zoneNote ? `（${province.zoneNote}）` : "";
  return `${province.name}${zone}最高价：92号 ${yuanFromCents(cents["92"])} 元/升，95号 ${yuanFromCents(cents["95"])} 元/升，0号柴油 ${yuanFromCents(cents["0"])} 元/升`;
}

function ceilingNote(province: ProvincePrice | undefined): string {
  const where = province ? province.name : "当地";
  return `最高价是${where}加油站最多能卖的价格，实际加油通常更便宜。`;
}

function alarmLines(description: string, trigger: string): string[] {
  return ["BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escapeText(description)}`, `TRIGGER:${trigger}`, "END:VALARM"];
}

function windowSummary(
  change: PriceChangeRecord | undefined,
  outcome: AdjustmentWindow["outcome"],
  province: ProvincePrice | undefined,
): string {
  const place = province ? province.name : "";
  if (!change || outcome === "unverified") return `${place}今天下午公布油价，看完再决定何时加油`;
  if (change.direction === "flat") return `${place}今天油价不变，随时可以加油`;
  if (change.direction === "up") return `${place}今晚24时后涨价，今天去加油`;
  return `${place}今晚24时后降价，零点后再加油`;
}

function windowDescription(
  window: AdjustmentWindow,
  change: PriceChangeRecord | undefined,
  province: ProvincePrice | undefined,
  retail: RetailPriceTable,
): string[] {
  const nextDay = formatChineseDate(addDays(window.date, 1));
  const lines = [`油价如果调整，从今天 24时开始，也就是${nextDay} 0时。`];
  if (!change || window.outcome === "unverified") {
    lines.push("结果一般下午公布。公布前不要提前加油。");
    lines.push("如果涨价，今天 24时前去加油；如果降价，等到零点以后再加。");
  } else if (change.direction === "flat") {
    lines.push("今天公布油价不变。今天和明天价格一样，按需要加油即可。");
  } else if (change.direction === "up") {
    lines.push("今天公布涨价。请在今天 24时前去加油，过了零点就按新的更高价格。");
  } else {
    lines.push("今天公布降价。今天 24时前还是原价，建议等到零点以后再去加油。");
  }

  if (province && window.date === retail.asOfWindow && change && change.direction !== "flat") {
    if (province.previousCentsPerLiter) lines.push(`24时前，${priceText(province, true)}。`);
    lines.push(`24时后，${priceText(province)}。`);
    lines.push(ceilingNote(province));
  } else if (province && window.date > retail.asOfWindow) {
    lines.push(`结果公布前，${priceText(province)}。`);
    lines.push(ceilingNote(province));
  }
  return lines;
}

function effectiveSummary(change: PriceChangeRecord, province: ProvincePrice | undefined): string {
  const place = province ? province.name : "";
  return change.direction === "up" ? `${place}油价已上涨，现在按新价格` : `${place}油价已下降，现在去加油更合适`;
}

export function buildIcs(calendar: CalendarData, options: IcsOptions = {}): string {
  const stamp = (options.stamp ?? "2026-12-28T00:00:00Z").replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const changes = new Map((options.changes ?? []).map((c) => [c.window, c]));
  const retail = options.retail ?? getRetailTable();
  const province = options.provinceId
    ? retail.provinces.find((item) => item.id === options.provinceId)
    : undefined;
  if (options.provinceId && !province) throw new RangeError(`未知省份：${options.provinceId}`);
  const uidSuffix = province ? `-${province.id}` : "";
  const calName = province ? `${province.name}油价与加油提醒` : "油价与加油提醒";
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//chinese-oil-adjustment//CN Oil Price Adjustment Windows//ZH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(calName)}`,
    "X-WR-TIMEZONE:Asia/Shanghai",
    "X-WR-CALDESC:调价日下午公布结果，新价格从当天 24 时开始。涨价就在 24 时前加油，降价就等零点以后。",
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
    const summary = windowSummary(change, w.outcome, province);
    const desc = windowDescription(w, change, province, retail);
    const alarmText =
      !change || w.outcome === "unverified"
        ? "今天下午看油价结果，再决定今天加还是零点后加"
        : change.direction === "up"
          ? "今晚24时后涨价，请在24时前去加油"
          : change.direction === "down"
            ? "今晚24时后降价，零点后再去加油"
            : "今天油价不变，按需要加油即可";
    const sequence = w.verified ? (change ? 4 : 3) : 2;
    lines.push(
      "BEGIN:VEVENT",
      `UID:oil-window-${compactDate(w.date)}${uidSuffix}@chinese-oil-adjustment`,
      `DTSTAMP:${stamp}`,
      `LAST-MODIFIED:${stamp}`,
      `SEQUENCE:${sequence}`,
      `DTSTART;VALUE=DATE:${compactDate(w.date)}`,
      `DTEND;VALUE=DATE:${compactDate(addDays(w.date, 1))}`,
      `SUMMARY:${escapeText(summary)}`,
      `DESCRIPTION:${escapeText(desc.join("\n"))}`,
      "CATEGORIES:加油提醒",
      "TRANSP:TRANSPARENT",
      ...alarmLines(alarmText, "PT16H"),
    );
    if (change?.direction === "up") lines.push(...alarmLines("还有3小时涨价，现在去加油", "PT21H"));
    if (w.notice) lines.push(`URL:${w.notice.url}`);
    lines.push("END:VEVENT");

    if (change && change.direction !== "flat") {
      const effectiveDate = addDays(w.date, 1);
      const effectiveDesc = [`从现在 0时起，按调整后的价格加油。`];
      if (province && w.date === retail.asOfWindow) {
        effectiveDesc.push(`${priceText(province)}。`);
        effectiveDesc.push(ceilingNote(province));
      } else if (change.direction === "down") {
        effectiveDesc.push("这次是降价，现在加油按新价格。");
      } else {
        effectiveDesc.push("这次是涨价，现在加油按新的更高价格。");
      }
      lines.push(
        "BEGIN:VEVENT",
        `UID:oil-effective-${compactDate(w.date)}${uidSuffix}@chinese-oil-adjustment`,
        `DTSTAMP:${stamp}`,
        `LAST-MODIFIED:${stamp}`,
        "SEQUENCE:3",
        `DTSTART;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T000000`,
        `DTEND;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T003000`,
        `SUMMARY:${escapeText(effectiveSummary(change, province))}`,
        `DESCRIPTION:${escapeText(effectiveDesc.join("\n"))}`,
        "CATEGORIES:油价已变化",
        "TRANSP:TRANSPARENT",
        ...alarmLines(effectiveSummary(change, province), "PT0S"),
        "END:VEVENT",
      );
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
