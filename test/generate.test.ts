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
    expect(event("20260106")).toContain("SUMMARY:成品油调价：不作调整");
    expect(event("20261210")).toContain("SUMMARY:成品油调价：不作调整");
    expect(event("20261224")).toContain("SUMMARY:成品油调价：汽油下调275元/吨");
    expect(event("20261224")).toContain("等到 2026年12月25日 零点以后");
    expect(event("20261224")).toContain("北京：92号 7.80，95号 8.30，0号柴油 7.50");
    expect(unfolded).not.toContain("T00:00:00+08:00");
    const effectiveStart = unfolded.indexOf("UID:oil-effective-20261224@");
    const effective = unfolded.slice(effectiveStart, unfolded.indexOf("END:VEVENT", effectiveStart));
    expect(effective).toContain("生效时间：2026年12月24日 24时（北京时间，即 2026年12月25日 0时）。");
    expect(effective).toContain("现价为自2026年12月24日 24时");
    expect(effective).toContain("不预估调后价格");
    const unverified = event("20270108");
    expect(unverified).toContain("SUMMARY:成品油调价窗口（待公告）");
    expect(unverified).toContain("不预估调后价格");
    expect(unverified).not.toContain("URL:");
  });

  it("省级日历只写该省现价", () => {
    const jiangsu = buildIcs(calendar, { changes, provinceId: "jiangsu" }).replace(/\r\n /g, "");
    expect(readFileSync(path.join(ROOT, "data/ics/jiangsu.ics"), "utf8")).toBe(
      buildIcs(calendar, { changes, provinceId: "jiangsu" }),
    );
    expect(jiangsu).toContain("X-WR-CALNAME:中国成品油调价与加油提醒（江苏）");
    expect(jiangsu).toContain("江苏：92号 7.77，95号 8.26，0号柴油 7.42");
    expect(jiangsu).toContain("SUMMARY:江苏现价：92号 7.77，95号 8.26，0号柴油 7.42");
    expect(jiangsu).not.toContain("北京：92号 7.80");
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
