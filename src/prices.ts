import retailJson from "../data/retail-prices.json";
import changesJson from "../data/price-changes.json";
import { addDays, normalizeDate, type DateInput } from "./dates.js";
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

const retail = retailJson as RetailPriceTable;
const changes = changesJson as PriceChangeRecord[];
const changeByWindow = new Map(changes.map((c) => [c.window, c]));
const provinceById = new Map(retail.provinces.map((p) => [p.id, p]));

export function listProvinces(): Array<{ id: string; name: string; zoneNote?: string }> {
  return retail.provinces.map((p) => ({ id: p.id, name: p.name, ...(p.zoneNote ? { zoneNote: p.zoneNote } : {}) }));
}

export function getRetailTable(): RetailPriceTable {
  return JSON.parse(JSON.stringify(retail)) as RetailPriceTable;
}

export function getNationalAdjustment(windowDate: string): PriceChangeRecord | null {
  const c = changeByWindow.get(windowDate);
  return c ? { ...c } : null;
}

export function listNationalAdjustments(): PriceChangeRecord[] {
  return changes.map((c) => ({ ...c }));
}

/**
 * 某省在指定时刻已生效的最高零售限价。
 * 当前只收录最近一次已生效价表；窗口日 24 时之前仍用上一轮价格，若上一轮升价未收录则返回 null。
 */
export function getRetailPrice(provinceId: string, at: DateInput | Date = new Date()): ProvincePrice | null {
  const province = provinceById.get(provinceId);
  if (!province) return null;
  const instant = at instanceof Date ? at : new Date(`${normalizeDate(at)}T12:00:00+08:00`);
  if (Number.isNaN(instant.getTime())) throw new RangeError("无效时间");
  if (instant.getTime() < Date.parse(retail.effectiveAt)) return null;
  return {
    ...province,
    centsPerLiter: { ...province.centsPerLiter },
  };
}

export function yuanFromCents(cents: number): string {
  return (cents / 100).toFixed(2);
}

/** 价表对应窗口的次日，便于说明“从哪天起是这个价”。 */
export function retailEffectiveDate(): string {
  return addDays(retail.asOfWindow, 1);
}
