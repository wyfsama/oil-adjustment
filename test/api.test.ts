import { describe, expect, it } from "vitest";
import {
  getCalendar,
  getWindowDetail,
  isAdjustmentWindow,
  listAdjustmentWindows,
  nextAdjustmentWindow,
  previousAdjustmentWindow,
} from "../src/index";

describe("isAdjustmentWindow", () => {
  it("窗口日返回 true", () => {
    expect(isAdjustmentWindow("2026-01-06")).toBe(true);
    expect(isAdjustmentWindow("2025-01-02")).toBe(true);
    expect(isAdjustmentWindow("2026-11-26")).toBe(true);
  });

  it("非窗口日返回 false（窗口前后一天、周末、普通工作日）", () => {
    expect(isAdjustmentWindow("2026-01-05")).toBe(false);
    expect(isAdjustmentWindow("2026-01-07")).toBe(false);
    expect(isAdjustmentWindow("2026-06-20")).toBe(false);
    expect(isAdjustmentWindow("2025-12-31")).toBe(false);
  });

  it("Date 按北京时间取日期", () => {
    // 2026-01-05 23:30 UTC = 2026-01-06 07:30 北京时间
    expect(isAdjustmentWindow(new Date("2026-01-05T23:30:00Z"))).toBe(true);
    // 2026-01-06 16:30 UTC = 2026-01-07 00:30 北京时间
    expect(isAdjustmentWindow(new Date("2026-01-06T16:30:00Z"))).toBe(false);
  });

  it("非法日期抛错", () => {
    expect(() => isAdjustmentWindow("2026-02-30")).toThrow(RangeError);
    expect(() => isAdjustmentWindow("2026/01/06")).toThrow(RangeError);
  });
});

describe("公告结果", () => {
  it("公告确认不作调整", () => {
    const d = getWindowDetail("2026-01-06");
    expect(d?.outcome).toBe("unchanged");
    expect(d?.verified).toBe(true);
    expect(d?.notice?.url).toBe("https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260106_1403050.html");

    const d2 = getWindowDetail("2025-09-23");
    expect(d2?.outcome).toBe("unchanged");
    expect(d2?.notice?.title).toContain("不作调整");
  });

  it("公告确认调整", () => {
    const d = getWindowDetail("2026-01-20");
    expect(d?.outcome).toBe("adjusted");
    expect(d?.verified).toBe(true);
    expect(d?.notice?.url).toMatch(/^https:\/\/www\.ndrc\.gov\.cn\//);
  });

  it("同一窗口有两条公告时保留相关公告", () => {
    const d = getWindowDetail("2026-03-23");
    expect(d?.notice?.title).toBe("2026年3月23日国内成品油价格调整");
    expect(d?.relatedNotices?.[0]?.title).toBe("国家对成品油价格采取临时调控措施");
  });

  it("尚未核对的窗口标为 unverified，且没有公告链接", () => {
    const d = getWindowDetail("2027-01-08");
    expect(d?.outcome).toBe("unverified");
    expect(d?.verified).toBe(false);
    expect(d?.notice).toBeNull();
  });

  it("已过去的 2026 年 12 月窗口已按发改委公告核对", () => {
    expect(getWindowDetail("2026-12-10")?.outcome).toBe("unchanged");
    expect(getWindowDetail("2026-12-24")?.outcome).toBe("adjusted");
    expect(getWindowDetail("2026-12-24")?.notice?.url).toBe("https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html");
  });

  it("非窗口日没有详情", () => {
    expect(getWindowDetail("2026-01-07")).toBeNull();
  });

  it("返回的是副本，修改不会影响内部数据", () => {
    const d = getWindowDetail("2026-01-06")!;
    d.outcome = "adjusted";
    expect(getWindowDetail("2026-01-06")!.outcome).toBe("unchanged");
  });
});

describe("跨年", () => {
  it("2025 年最后一个窗口之后的下一个窗口在 2026 年", () => {
    expect(nextAdjustmentWindow("2025-12-23")?.date).toBe("2026-01-06");
    expect(nextAdjustmentWindow("2025-12-31")?.date).toBe("2026-01-06");
  });

  it("2026 年最后一个窗口之后的下一个窗口在 2027 年", () => {
    expect(nextAdjustmentWindow("2026-12-25")?.date).toBe("2027-01-08");
  });

  it("上一个窗口可以跨年", () => {
    expect(previousAdjustmentWindow("2026-01-06")?.date).toBe("2025-12-22");
    expect(previousAdjustmentWindow("2026-01-01")?.date).toBe("2025-12-22");
  });
});

describe("nextAdjustmentWindow", () => {
  it("当天是窗口时返回当天", () => {
    expect(nextAdjustmentWindow("2026-01-06")?.date).toBe("2026-01-06");
  });

  it("超出覆盖范围返回 null", () => {
    expect(nextAdjustmentWindow("2028-01-01")).toBeNull();
    expect(previousAdjustmentWindow("2025-01-02")).toBeNull();
  });
});

describe("数据一致性", () => {
  it("覆盖 2025、2026、2027，每年 25 个窗口", () => {
    const cal = getCalendar();
    expect(cal.coverage.years).toEqual([2025, 2026, 2027]);
    for (const y of [2025, 2026, 2027]) expect(listAdjustmentWindows(y)).toHaveLength(25);
  });

  it("已核对的窗口都有发改委链接；未核对的窗口都没有链接", () => {
    for (const w of listAdjustmentWindows()) {
      if (w.verified) {
        expect(w.notice?.url).toMatch(/^https:\/\/www\.ndrc\.gov\.cn\/xwdt\/xwfb\/\d{6}\/t\d{8}_\d+\.html$/);
        expect(["adjusted", "unchanged"]).toContain(w.outcome);
      } else {
        expect(w.notice).toBeNull();
        expect(w.outcome).toBe("unverified");
      }
    }
  });

  it("窗口按日期升序且不重复，effectiveAt 为次日 00:00+08:00", () => {
    const ws = listAdjustmentWindows();
    for (let i = 1; i < ws.length; i += 1) expect(ws[i]!.date > ws[i - 1]!.date).toBe(true);
    const w = getWindowDetail("2026-01-06")!;
    expect(w.effectiveAt).toBe("2026-01-07T00:00:00+08:00");
  });
});
