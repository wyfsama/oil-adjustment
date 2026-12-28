import { describe, expect, it } from "vitest";
import { adviseRefuel } from "../src/advice";
import { parseNationalAdjustment } from "../src/notice-parse";
import { getNationalAdjustment, getRetailPrice, listProvinces } from "../src/prices";

describe("公告幅度解析", () => {
  it("识别上调、下调、均价和不作调整", () => {
    expect(parseNationalAdjustment("国内汽、柴油价格每吨分别下调275元、270元")?.gasolineYuanPerTon).toBe(-275);
    expect(parseNationalAdjustment("每吨分别上涨340元和325元")?.dieselYuanPerTon).toBe(325);
    expect(parseNationalAdjustment("每吨均降低55元")?.gasolineYuanPerTon).toBe(-55);
    expect(parseNationalAdjustment("本次汽、柴油价格不作调整")?.direction).toBe("flat");
  });

  it("调控公告采用实际幅度，而不是应调幅度", () => {
    const parsed = parseNationalAdjustment("每吨应分别上调800元、770元，调控后实际上调420元、400元");
    expect(parsed).toMatchObject({ direction: "up", gasolineYuanPerTon: 420, dieselYuanPerTon: 400, regulated: true });
  });

  it("无法识别时返回 null", () => {
    expect(parseNationalAdjustment("今日无相关内容")).toBeNull();
  });
});

describe("零售限价和加油建议", () => {
  it("收录 31 个省级地区，北京价格与官方通知一致", () => {
    expect(listProvinces()).toHaveLength(31);
    expect(getRetailPrice("beijing", new Date("2026-12-28T04:00:00Z"))?.centsPerLiter).toEqual({
      "92": 780,
      "95": 830,
      "0": 750,
    });
    expect(getRetailPrice("jiangsu", new Date("2026-12-28T04:00:00Z"))?.previousCentsPerLiter).toEqual({
      "92": 799,
      "95": 849,
      "0": 765,
    });
    expect(getRetailPrice("beijing", new Date("2026-12-24T15:00:00Z"))).toBeNull();
  });

  it("12 月 24 日公告为下调", () => {
    expect(getNationalAdjustment("2026-12-24")).toMatchObject({
      direction: "down",
      gasolineYuanPerTon: -275,
      dieselYuanPerTon: -270,
    });
  });

  it("下调窗口日建议等到零点后，非窗口日不预测下一轮", () => {
    const onWindow = adviseRefuel({
      provinceId: "shanghai",
      grade: "92",
      at: new Date("2026-12-24T10:00:00Z"),
    });
    expect(onWindow.action).toBe("wait-for-decrease");
    expect(onWindow.headline).toContain("零点");

    const later = adviseRefuel({
      provinceId: "shanghai",
      grade: "92",
      at: new Date("2026-12-28T04:00:00Z"),
    });
    expect(later.currentYuanPerLiter).toBe("7.76");
    expect(later.nextWindow).toBe("2027-01-08");
    expect(later.action).toBe("wait-for-notice");
    expect(later.headline).toContain("2027-01-08");
  });

  it("已公布上调的窗口日建议 24 时前加油", () => {
    const advice = adviseRefuel({
      provinceId: "beijing",
      at: new Date("2026-10-29T08:00:00Z"),
    });
    expect(advice.action).toBe("fill-before-increase");
    expect(getNationalAdjustment("2026-10-29")?.direction).toBe("up");
  });
});
