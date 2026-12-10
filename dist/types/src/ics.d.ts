import type { CalendarData } from "./types.js";
export interface IcsOptions {
    /** DTSTAMP, e.g. "2026-12-10T06:00:00Z". Defaults to a fixed value so builds are reproducible. */
    stamp?: string;
}
export declare function buildIcs(calendar: CalendarData, options?: IcsOptions): string;
