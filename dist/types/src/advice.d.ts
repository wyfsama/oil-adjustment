import { type FuelGrade } from "./prices.js";
export type AdviceAction = "fill-before-increase" | "wait-for-decrease" | "price-stable" | "wait-for-notice" | "unknown";
export interface RefuelAdvice {
    action: AdviceAction;
    headline: string;
    detail: string;
    provinceId: string;
    grade: FuelGrade;
    liters: number;
    currentYuanPerLiter: string | null;
    nextWindow: string | null;
    effectiveAt: string | null;
    estimatedDeltaYuan: string | null;
}
/**
 * 根据已公布的调价结果，判断现在加油是否划算。
 * 窗口结果未公布时不预测涨跌。
 */
export declare function adviseRefuel(input: {
    provinceId: string;
    grade?: FuelGrade;
    liters?: number;
    at?: Date;
}): RefuelAdvice;
export declare function formatRetailLine(provinceId: string, grade: FuelGrade, at?: Date): string | null;
