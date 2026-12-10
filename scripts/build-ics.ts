/** 从 data/calendar.json 生成 data/adjustments.ics（全天事件，区分公告确认调整 / 不作调整 / 未核对）。 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIcs } from "../src/ics";
import type { CalendarData } from "../src/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
const out = path.join(ROOT, "data/adjustments.ics");
writeFileSync(out, buildIcs(calendar));
console.log(`wrote ${out}: ${calendar.windows.length} events`);
