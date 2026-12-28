import { type DateInput } from "./dates.js";
import type { NationalAdjustment } from "./notice-parse.js";
export type FuelGrade = "92" | "95" | "0";
export interface ProvincePrice {
    id: string;
    name: string;
    centsPerLiter: Record<FuelGrade, number>;
    /** 本轮生效前仍在执行的最高零售限价。没有核对到当地上一轮升价时省略。 */
    previousCentsPerLiter?: Record<FuelGrade, number>;
    source: string;
    previousSource?: string;
    zoneNote?: string;
}
export interface RetailPriceTable {
    asOfWindow: string;
    effectiveAt: string;
    note: string;
    nationalAverageChangeYuanPerLiter: Record<FuelGrade, number>;
    provinces: ProvincePrice[];
}
export interface PriceChangeRecord extends NationalAdjustment {
    window: string;
    noticeUrl: string;
}
export declare function listProvinces(): Array<{
    id: string;
    name: string;
    zoneNote?: string;
}>;
export declare function getRetailTable(): RetailPriceTable;
export declare function getNationalAdjustment(windowDate: string): PriceChangeRecord | null;
export declare function listNationalAdjustments(): PriceChangeRecord[];
/**
 * 某省在指定时刻已生效的最高零售限价。
 * 当前只收录最近一次已生效价表；窗口日 24 时之前仍用上一轮价格，若上一轮升价未收录则返回 null。
 */
export declare function getRetailPrice(provinceId: string, at?: DateInput | Date): ProvincePrice | null;
export declare function yuanFromCents(cents: number): string;
/** 价表对应窗口的次日，便于说明“从哪天起是这个价”。 */
export declare function retailEffectiveDate(): string;
