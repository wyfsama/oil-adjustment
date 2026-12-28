import type { CalendarData } from "./types.js";
import type { PriceChangeRecord } from "./prices.js";
export interface IcsOptions {
    /** DTSTAMP, e.g. "2026-12-10T06:00:00Z". Defaults to a fixed value so builds are reproducible. */
    stamp?: string;
    changes?: readonly PriceChangeRecord[];
}
export declare function buildIcs(calendar: CalendarData, options?: IcsOptions): string;
