import calendarJson from "../data/calendar.json";
import { addDays } from "./dates.js";
import { getNationalAdjustment, getRetailPrice, listProvinces, yuanFromCents, type FuelGrade } from "./prices.js";

function listKnownProvince(id: string): boolean {
  return listProvinces().some((p) => p.id === id);
}
import type { AdjustmentWindow, CalendarData } from "./types.js";

const windows = (calendarJson as unknown as CalendarData).windows;

function getWindowDetail(date: string): AdjustmentWindow | null {
  return windows.find((w) => w.date === date) ?? null;
}

function nextAdjustmentWindow(date: string): AdjustmentWindow | null {
  return windows.find((w) => w.date >= date) ?? null;
}

function previousAdjustmentWindow(date: string): AdjustmentWindow | null {
  for (let i = windows.length - 1; i >= 0; i -= 1) {
    if (windows[i]!.date < date) return windows[i]!;
  }
  return null;
}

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

function priceText(grade: FuelGrade, yuan: string | null): string {
  return yuan ? `当前${grade}号最高零售限价 ${yuan} 元/升。` : "这一天的当地升价未完整收录。";
}

function shanghaiDate(at: Date): string {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = fmt.formatToParts(at);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/**
 * 根据已公布的调价结果，判断现在加油是否划算。
 * 窗口结果未公布时不预测涨跌。
 */
export function adviseRefuel(input: {
  provinceId: string;
  grade?: FuelGrade;
  liters?: number;
  at?: Date;
}): RefuelAdvice {
  const grade = input.grade ?? "92";
  const liters = input.liters ?? 50;
  if (!Number.isFinite(liters) || liters <= 0) throw new RangeError("加油升数应大于 0");
  const at = input.at ?? new Date();
  const date = shanghaiDate(at);
  const price = getRetailPrice(input.provinceId, at);
  const currentYuanPerLiter = price ? yuanFromCents(price.centsPerLiter[grade]) : null;
  const todayWindow = getWindowDetail(date);
  const upcoming = nextAdjustmentWindow(date);
  const previous = previousAdjustmentWindow(date);

  const base = {
    provinceId: input.provinceId,
    grade,
    liters,
    currentYuanPerLiter,
    nextWindow: upcoming?.date ?? null,
    effectiveAt: upcoming?.effectiveAt ?? null,
    estimatedDeltaYuan: null as string | null,
  };

  if (!price && !listKnownProvince(input.provinceId)) {
    return {
      ...base,
      action: "unknown",
      headline: "还没有该地区已生效的升价",
      detail: "请选择省份。页面展示的是当地最高零售限价，加油站实际售价可能更低。",
    };
  }

  // 窗口日且尚未到 24 时：以当天公告为准。
  if (todayWindow) {
    const change = getNationalAdjustment(todayWindow.date);
    if (!todayWindow.verified || !change) {
      return {
        ...base,
        action: "wait-for-notice",
        headline: "今天是调价窗口，先等发改委公告",
        detail: `新价格在今天 24 时（北京时间）才生效。公告公布前不能判断该提前加还是等一等。${priceText(grade, currentYuanPerLiter)}`,
      };
    }
    if (change.direction === "flat") {
      return {
        ...base,
        action: "price-stable",
        headline: "今天公告不作调整，早晚加油价格一样",
        detail: `今晚 24 时后限价不变。${priceText(grade, currentYuanPerLiter)}按需要加油即可。`,
      };
    }
    if (change.direction === "up") {
      return {
        ...base,
        action: "fill-before-increase",
        headline: "今晚 24 时起油价上调，现在加更划算",
        detail: `${change.summary}。${grade}号请在今天 24 时前加完；过了零点就按新价格结算。${priceText(grade, currentYuanPerLiter)}`,
      };
    }
    return {
      ...base,
      action: "wait-for-decrease",
      headline: "今晚 24 时起油价下调，过了零点再加更划算",
      detail: `${change.summary}。现在仍是旧价格，建议等到 ${addDays(date, 1)} 零点后再加。${priceText(grade, currentYuanPerLiter)}`,
    };
  }

  const nextDate = upcoming?.date ?? null;
  const last = previous ? getNationalAdjustment(previous.date) : null;
  const lastText = last
    ? last.direction === "flat"
      ? "上一轮公告不作调整。"
      : `上一轮${last.summary}，已于 ${addDays(previous!.date, 1)} 零点生效。`
    : "";

  if (!nextDate) {
    return {
      ...base,
      action: "price-stable",
      headline: "当前没有已收录的后续调价窗口",
      detail: `${lastText}当前${grade}号最高零售限价 ${currentYuanPerLiter} 元/升。`,
    };
  }

  // 非窗口日：下一轮结果通常要到窗口日下午才公布。
  return {
    ...base,
    action: upcoming?.verified ? "price-stable" : "wait-for-notice",
    headline: `下次调价窗口是 ${nextDate}，在那之前价格不变`,
    detail: `${lastText}下次窗口 ${nextDate} 24 时前，${grade}号最高零售限价维持 ${currentYuanPerLiter} 元/升。窗口结果未公布前，不能提前断定该不该抢在调价前加油。油箱够用的话，等 ${nextDate} 公告出来再决定。`,
  };
}

export function formatRetailLine(provinceId: string, grade: FuelGrade, at: Date = new Date()): string | null {
  const price = getRetailPrice(provinceId, at);
  if (!price) return null;
  return `${price.name}${grade}号最高零售限价 ${yuanFromCents(price.centsPerLiter[grade])} 元/升`;
}
