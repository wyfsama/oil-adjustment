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
/** `text` 可以是公告 HTML 或纯文本。 */
export declare function parseNationalAdjustment(text: string): NationalAdjustment | null;
