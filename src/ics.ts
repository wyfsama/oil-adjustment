import type { AdjustmentWindow, CalendarData } from "./types.js";
import { addDays } from "./dates.js";
import { getRetailTable, yuanFromCents, type PriceChangeRecord, type RetailPriceTable } from "./prices.js";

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
  /** 只写入该省最高零售限价。省略时列出全部省级地区。 */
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

function formatLiterDelta(yuanPerLiter: number): string {
  const amount = Math.abs(yuanPerLiter).toFixed(2);
  if (yuanPerLiter > 0) return `上调${amount}元`;
  if (yuanPerLiter < 0) return `下调${amount}元`;
  return "不作调整";
}

function provincePriceLine(province: RetailPriceTable["provinces"][number]): string {
  const zone = province.zoneNote ? `（${province.zoneNote}）` : "";
  return `${province.name}${zone}：92号 ${yuanFromCents(province.centsPerLiter["92"])}，95号 ${yuanFromCents(province.centsPerLiter["95"])}，0号柴油 ${yuanFromCents(province.centsPerLiter["0"])}`;
}

function currentPriceLines(retail: RetailPriceTable, nextWindowDate: string | null, provinceId?: string): string[] {
  const avg = retail.nationalAverageChangeYuanPerLiter;
  const provinces = provinceId ? retail.provinces.filter((province) => province.id === provinceId) : retail.provinces;
  if (provinceId && provinces.length !== 1) throw new RangeError(`未知省份：${provinceId}`);
  const lines = [
    `全国平均每升：92号汽油${formatLiterDelta(avg["92"])}，95号汽油${formatLiterDelta(avg["95"])}，0号柴油${formatLiterDelta(avg["0"])}。`,
    provinceId
      ? `${provinces[0]!.name}现价为自${formatEffectiveTime(retail.asOfWindow)}起执行的最高零售限价，单位元/升：`
      : `现价为自${formatEffectiveTime(retail.asOfWindow)}起执行的最高零售限价，单位元/升：`,
  ];
  for (const province of provinces) lines.push(provincePriceLine(province));
  lines.push("以上是最高零售限价，加油站实际售价可能更低。各地每升调价幅度可能与全国平均略有差别。");
  if (nextWindowDate) {
    lines.push(
      `下一轮窗口是 ${formatChineseDate(nextWindowDate)}。该轮公告公布前，现价维持不变，不预估调后价格。`,
    );
  } else {
    lines.push("目前没有已收录的后续调价窗口。");
  }
  return lines;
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
    return `上调在 ${formatChineseDate(windowDate)} 24 时生效。若要按旧价格加油，请在当天 24 时前加完。`;
  }
  return `下调在 ${formatChineseDate(windowDate)} 24 时生效。若要按新价格加油，请等到 ${formatChineseDate(addDays(windowDate, 1))} 零点以后。`;
}

export function buildIcs(calendar: CalendarData, options: IcsOptions = {}): string {
  const stamp = (options.stamp ?? "2026-12-28T00:00:00Z").replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const changes = new Map((options.changes ?? []).map((c) => [c.window, c]));
  const retail = options.retail ?? getRetailTable();
  const province = options.provinceId
    ? retail.provinces.find((item) => item.id === options.provinceId)
    : undefined;
  if (options.provinceId && !province) throw new RangeError(`未知省份：${options.provinceId}`);
  const nextAfterRetail = calendar.windows.find((item) => item.date > retail.asOfWindow)?.date ?? null;
  const uidSuffix = province ? `-${province.id}` : "";
  const calName = province ? `中国成品油调价与加油提醒（${province.name}）` : "中国成品油调价与加油提醒";
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//chinese-oil-adjustment//CN Oil Price Adjustment Windows//ZH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(calName)}`,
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
    let summary = w.outcome === "unverified" ? "成品油调价窗口（待公告）" : `成品油调价：${label}`;
    if (province && w.date === retail.asOfWindow) {
      summary = `${province.name}现价：92号 ${yuanFromCents(province.centsPerLiter["92"])}，95号 ${yuanFromCents(province.centsPerLiter["95"])}，0号柴油 ${yuanFromCents(province.centsPerLiter["0"])}`;
    }
    const desc: string[] = [
      `${w.year} 年第 ${w.round} 个调价窗口。`,
      `新价格于 ${formatEffectiveTime(w.date)} 生效。`,
      `公告结果：${label}。`,
      adviceLine(change, w.date),
    ];
    if (change && change.direction !== "flat") {
      desc.push(`柴油标准品每吨${change.dieselYuanPerTon > 0 ? "上调" : "下调"}${Math.abs(change.dieselYuanPerTon)}元。`);
    }
    if (w.notice) desc.push(`国家发改委公告：${w.notice.title}`);
    else desc.push("尚未找到国家发改委公告，结果待核对。");
    if (w.date === retail.asOfWindow) desc.push(...currentPriceLines(retail, nextAfterRetail, options.provinceId));
    else if (!w.verified) {
      desc.push(`本轮公告公布前，最高零售限价维持 ${formatEffectiveTime(retail.asOfWindow)} 起执行的现价，不预估调后价格。`);
      if (province) desc.push(...currentPriceLines(retail, nextAfterRetail, options.provinceId));
    }

    const sequence = w.verified ? (change ? 3 : 2) : 1;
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
      let effectiveSummary =
        change.direction === "up" ? "新油价已上调，此后按新价格加油" : "新油价已下调，现在加油更合适";
      if (province && w.date === retail.asOfWindow) {
        effectiveSummary = `${province.name}现价：92号 ${yuanFromCents(province.centsPerLiter["92"])}，95号 ${yuanFromCents(province.centsPerLiter["95"])}，0号柴油 ${yuanFromCents(province.centsPerLiter["0"])}`;
      }
      lines.push(
        "BEGIN:VEVENT",
        `UID:oil-effective-${compactDate(w.date)}${uidSuffix}@chinese-oil-adjustment`,
        `DTSTAMP:${stamp}`,
        `LAST-MODIFIED:${stamp}`,
        "SEQUENCE:2",
        `DTSTART;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T000000`,
        `DTEND;TZID=Asia/Shanghai:${compactDate(effectiveDate)}T003000`,
        `SUMMARY:${escapeText(effectiveSummary)}`,
        `DESCRIPTION:${escapeText(
          [
            `${change.summary}。`,
            `生效时间：${formatEffectiveTime(w.date)}。`,
            ...(w.date === retail.asOfWindow ? currentPriceLines(retail, nextAfterRetail, options.provinceId) : []),
          ].join("\n"),
        )}`,
        "CATEGORIES:油价生效",
        "TRANSP:TRANSPARENT",
        "END:VEVENT",
      );
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
