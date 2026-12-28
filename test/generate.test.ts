import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildCalendar } from "../scripts/build-calendar";
import { buildIcs } from "../src/ics";
import { buildHolidayCalendar, isWorkday } from "../src/generate";
import type { PriceChangeRecord } from "../src/prices";
import type { CalendarData } from "../src/types";

const ROOT = path.resolve(__dirname, "..");

describe("窗口推算", () => {
  it("重新推算的结果与 data/calendar.json 一致", () => {
    const stored = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
    expect(buildCalendar()).toEqual(stored);
  });

  it("调休上班的周末算工作日，工作日放假不算", () => {
    const h2026 = JSON.parse(readFileSync(path.join(ROOT, "data/holidays/2026.json"), "utf8"));
    const cal = buildHolidayCalendar([h2026]);
    expect(isWorkday("2026-01-04", cal)).toBe(true); // 周日，元旦调休上班
    expect(isWorkday("2026-01-02", cal)).toBe(false); // 周五，元旦放假
    expect(isWorkday("2026-02-14", cal)).toBe(true); // 周六，春节调休上班
    expect(isWorkday("2026-10-01", cal)).toBe(false);
    expect(isWorkday("2026-10-10", cal)).toBe(true); // 周六，国庆调休上班
  });

  it("跨春节、国庆的窗口间隔符合节假日安排", () => {
    const dates = buildCalendar().windows.map((w) => w.date);
    // 2026 春节 2/15–2/23 放假：2/3 → 2/24
    expect(dates).toContain("2026-02-03");
    expect(dates).toContain("2026-02-24");
    // 2026 国庆 10/1–10/7 放假：9/24 → 10/15
    expect(dates).toContain("2026-09-24");
    expect(dates).toContain("2026-10-15");
  });
});

describe("ics", () => {
  const calendar = buildCalendar();
  const changes = JSON.parse(readFileSync(path.join(ROOT, "data/price-changes.json"), "utf8")) as PriceChangeRecord[];
  const ics = buildIcs(calendar, { changes });
  const unfolded = ics.replace(/\r\n /g, "");

  it("与 data/adjustments.ics 一致", () => {
    expect(readFileSync(path.join(ROOT, "data/adjustments.ics"), "utf8")).toBe(ics);
  });

  it("每个窗口一个全天事件，调价生效另有提醒", () => {
    const windows = unfolded.match(/UID:oil-window-/g) ?? [];
    expect(windows).toHaveLength(calendar.windows.length);
    expect(unfolded).toContain("DTSTART;VALUE=DATE:20260106");
    expect(unfolded).toContain("UID:oil-effective-20261224@chinese-oil-adjustment");
    expect(unfolded).toContain("BEGIN:VTIMEZONE");
  });

  it("写明上调、下调、不作调整，未核对窗口不编造结果", () => {
    const event = (uid: string) => {
      const start = unfolded.indexOf(`UID:oil-window-${uid}@`);
      return unfolded.slice(start, unfolded.indexOf("END:VEVENT", start));
    };
    expect(event("20260106")).toContain("SUMMARY:今天油价不变，随时可以加油");
    expect(event("20261210")).toContain("SUMMARY:今天油价不变，随时可以加油");
    expect(event("20261224")).toContain("SUMMARY:今晚24时后降价，零点后再加油");
    expect(event("20261224")).toContain("建议等到零点以后再去加油");
    expect(event("20261224")).toContain("TRIGGER:PT16H");
    expect(unfolded).not.toContain("T00:00:00+08:00");
    expect(unfolded).not.toContain("第 25 个调价窗口");
    const effectiveStart = unfolded.indexOf("UID:oil-effective-20261224@");
    const effective = unfolded.slice(effectiveStart, unfolded.indexOf("END:VEVENT", effectiveStart));
    expect(effective).toContain("SUMMARY:油价已下降，现在去加油更合适");
    expect(effective).toContain("从现在 0时起，按调整后的价格加油。");
    const unverified = event("20270108");
    expect(unverified).toContain("SUMMARY:今天下午公布油价，看完再决定何时加油");
    expect(unverified).toContain("如果涨价，今天 24时前去加油");
    expect(unverified).not.toContain("URL:");
  });

  it("省级日历写明调价前后的当地最高价和加油时间", () => {
    const jiangsu = buildIcs(calendar, { changes, provinceId: "jiangsu" }).replace(/\r\n /g, "");
    expect(readFileSync(path.join(ROOT, "data/ics/jiangsu.ics"), "utf8")).toBe(
      buildIcs(calendar, { changes, provinceId: "jiangsu" }),
    );
    expect(jiangsu).toContain("X-WR-CALNAME:江苏油价与加油提醒");
    expect(jiangsu).toContain("SUMMARY:江苏今晚24时后降价，零点后再加油");
    expect(jiangsu).toContain("24时前，江苏最高价：92号 7.99 元/升，95号 8.49 元/升，0号柴油 7.65 元/升。");
    expect(jiangsu).toContain("24时后，江苏最高价：92号 7.77 元/升，95号 8.26 元/升，0号柴油 7.42 元/升。");
    expect(jiangsu).toContain("最高价是江苏加油站最多能卖的价格");
    expect(jiangsu).toContain("SUMMARY:江苏油价已下降，现在去加油更合适");
    expect(jiangsu).not.toContain("北京最高价");
    expect(jiangsu).toContain("UID:oil-effective-20261224-jiangsu@chinese-oil-adjustment");
  });

  it("每行不超过 75 字节，使用 CRLF", () => {
    for (const line of ics.split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
    expect(ics.includes("\n") && !ics.replace(/\r\n/g, "").includes("\n")).toBe(true);
    const jiangsu = readFileSync(path.join(ROOT, "data/ics/jiangsu.ics"), "utf8");
    for (const line of jiangsu.split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });
});
