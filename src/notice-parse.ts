/** 从国家发改委成品油价格公告正文解析全国标准品调价幅度。解析失败返回 null，不猜测。 */

export type PriceDirection = "up" | "down" | "flat";

export interface NationalAdjustment {
  direction: PriceDirection;
  /** 汽油标准品，元/吨；上调为正，下调为负，不作调整为 0 */
  gasolineYuanPerTon: number;
  /** 柴油标准品，元/吨；上调为正，下调为负，不作调整为 0 */
  dieselYuanPerTon: number;
  /** 是否属于临时调控或适当调整后的实际幅度 */
  regulated: boolean;
  summary: string;
}

function signed(direction: "up" | "down", gasoline: number, diesel: number, regulated: boolean): NationalAdjustment {
  const sign = direction === "up" ? 1 : -1;
  const verb = direction === "up" ? "上调" : "下调";
  return {
    direction,
    gasolineYuanPerTon: sign * gasoline,
    dieselYuanPerTon: sign * diesel,
    regulated,
    summary: regulated
      ? `调控后汽油每吨${verb}${gasoline}元、柴油每吨${verb}${diesel}元`
      : `汽油每吨${verb}${gasoline}元、柴油每吨${verb}${diesel}元`,
  };
}

function pair(direction: "up" | "down", a: string, b: string | undefined, regulated: boolean): NationalAdjustment {
  const gasoline = Number(a);
  const diesel = b === undefined ? gasoline : Number(b);
  return signed(direction, gasoline, diesel, regulated);
}

/** `text` 可以是公告 HTML 或纯文本。 */
export function parseNationalAdjustment(text: string): NationalAdjustment | null {
  const t = text.replace(/<[^>]+>/g, "").replace(/\s+/g, "");
  if (!t) return null;
  if (t.includes("不作调整")) {
    return {
      direction: "flat",
      gasolineYuanPerTon: 0,
      dieselYuanPerTon: 0,
      regulated: false,
      summary: "不作调整",
    };
  }

  const actualUp = /实际上调(\d+)元、(\d+)元/.exec(t);
  if (actualUp) return pair("up", actualUp[1]!, actualUp[2], true);
  const actualDown = /实际下调(\d+)元、(\d+)元/.exec(t);
  if (actualDown) return pair("down", actualDown[1]!, actualDown[2], true);

  const patterns: Array<[RegExp, "up" | "down"]> = [
    [/每吨分别上调(\d+)元、(\d+)元/, "up"],
    [/每吨分别下调(\d+)元、(\d+)元/, "down"],
    [/每吨分别上涨(\d+)元和(\d+)元/, "up"],
    [/每吨分别降低(\d+)元和(\d+)元/, "down"],
    [/每吨均上涨(\d+)元/, "up"],
    [/每吨均降低(\d+)元/, "down"],
    [/每吨均上调(\d+)元/, "up"],
    [/每吨均下调(\d+)元/, "down"],
  ];
  for (const [re, direction] of patterns) {
    const m = re.exec(t);
    if (m) return pair(direction, m[1]!, m[2], false);
  }
  return null;
}
