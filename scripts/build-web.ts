/** 把日历、油价和建议页需要的数据写到 web/，供静态服务和日历导入使用。 */
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WEB = path.join(ROOT, "web");
mkdirSync(WEB, { recursive: true });

const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8"));
const changes = JSON.parse(readFileSync(path.join(ROOT, "data/price-changes.json"), "utf8"));
const retail = JSON.parse(readFileSync(path.join(ROOT, "data/retail-prices.json"), "utf8"));
writeFileSync(path.join(WEB, "data.json"), JSON.stringify({ calendar, changes, retail }, null, 2) + "\n");
copyFileSync(path.join(ROOT, "data/adjustments.ics"), path.join(WEB, "adjustments.ics"));
const provinceSrc = path.join(ROOT, "data/ics");
const provinceDest = path.join(WEB, "ics");
mkdirSync(provinceDest, { recursive: true });
for (const name of readdirSync(provinceSrc)) {
  if (name.endsWith(".ics")) copyFileSync(path.join(provinceSrc, name), path.join(provinceDest, name));
}
console.log(`wrote ${WEB}/data.json, adjustments.ics and provincial calendars`);
