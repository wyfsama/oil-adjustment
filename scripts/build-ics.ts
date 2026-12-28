/** 从 data/calendar.json 和 data/price-changes.json 生成 data/adjustments.ics。 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIcs } from "../src/ics";
import type { CalendarData } from "../src/types";
import type { PriceChangeRecord } from "../src/prices";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
const changes = JSON.parse(readFileSync(path.join(ROOT, "data/price-changes.json"), "utf8")) as PriceChangeRecord[];
const out = path.join(ROOT, "data/adjustments.ics");
writeFileSync(out, buildIcs(calendar, { changes }));
console.log(`wrote ${out}: ${calendar.windows.length} windows`);
