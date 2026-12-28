/** 生成全国日历，以及各省只含当地最高零售限价的日历。 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIcs } from "../src/ics";
import type { CalendarData } from "../src/types";
import type { PriceChangeRecord, RetailPriceTable } from "../src/prices";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
const changes = JSON.parse(readFileSync(path.join(ROOT, "data/price-changes.json"), "utf8")) as PriceChangeRecord[];
const retail = JSON.parse(readFileSync(path.join(ROOT, "data/retail-prices.json"), "utf8")) as RetailPriceTable;
const out = path.join(ROOT, "data/adjustments.ics");
writeFileSync(out, buildIcs(calendar, { changes, retail }));

const provinceDir = path.join(ROOT, "data/ics");
mkdirSync(provinceDir, { recursive: true });
for (const province of retail.provinces) {
  const file = path.join(provinceDir, `${province.id}.ics`);
  writeFileSync(file, buildIcs(calendar, { changes, retail, provinceId: province.id }));
}
console.log(`wrote ${out}: ${calendar.windows.length} windows, ${retail.provinces.length} provincial calendars`);
