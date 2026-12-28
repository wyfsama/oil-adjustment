import type { CalendarData } from "./types.js";
import { type PriceChangeRecord, type RetailPriceTable } from "./prices.js";
export interface IcsOptions {
    /** DTSTAMP, e.g. "2026-12-10T06:00:00Z". Defaults to a fixed value so builds are reproducible. */
    stamp?: string;
    changes?: readonly PriceChangeRecord[];
    /** 最近一轮已生效的各地最高零售限价。默认读取 data/retail-prices.json。 */
    retail?: RetailPriceTable;
    /** 只写入该省最高零售限价。省略时列出全部省级地区。 */
    provinceId?: string;
}
/** 把 YYYY-MM-DD 写成 2026年12月25日。 */
export declare function formatChineseDate(iso: string): string;
/** 窗口日 24 时，也就是次日 0 时。 */
export declare function formatEffectiveTime(windowDate: string): string;
export declare function buildIcs(calendar: CalendarData, options?: IcsOptions): string;
