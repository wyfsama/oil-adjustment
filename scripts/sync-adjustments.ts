/**
 * 读取已核对窗口的发改委公告正文，解析全国汽、柴油标准品调价幅度，写入 data/price-changes.json。
 * 解析失败的窗口不会写入，也不会猜测涨跌。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseNationalAdjustment, type NationalAdjustment } from "../src/notice-parse";
import type { CalendarData } from "../src/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

interface PriceChangeRecord extends NationalAdjustment {
  window: string;
  noticeUrl: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "User-Agent": "chinese-oil-adjustment/0.1 (+price sync)" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
  const outPath = path.join(ROOT, "data/price-changes.json");
  let existing: PriceChangeRecord[] = [];
  try {
    existing = JSON.parse(readFileSync(outPath, "utf8")) as PriceChangeRecord[];
  } catch {
    existing = [];
  }
  const known = new Map(existing.map((r) => [r.window, r]));
  const records: PriceChangeRecord[] = [];

  for (const w of calendar.windows) {
    if (!w.verified || !w.notice) continue;
    const cached = known.get(w.date);
    if (cached && cached.noticeUrl === w.notice.url) {
      records.push(cached);
      continue;
    }
    const html = await fetchText(w.notice.url);
    const parsed = parseNationalAdjustment(html);
    if (!parsed) {
      console.warn(`未能解析调价幅度，跳过：${w.date} ${w.notice.url}`);
      await sleep(300);
      continue;
    }
    if (w.outcome === "unchanged" && parsed.direction !== "flat") {
      console.warn(`窗口 ${w.date} 标记为不作调整，但公告解析为 ${parsed.summary}，跳过`);
      await sleep(300);
      continue;
    }
    if (w.outcome === "adjusted" && parsed.direction === "flat") {
      console.warn(`窗口 ${w.date} 标记为调整，但公告解析为不作调整，跳过`);
      await sleep(300);
      continue;
    }
    records.push({ window: w.date, noticeUrl: w.notice.url, ...parsed });
    console.log(`${w.date} ${parsed.summary}`);
    await sleep(300);
  }

  records.sort((a, b) => a.window.localeCompare(b.window));
  if (dryRun) {
    console.log(`dry-run：${records.length} 条未写入`);
    return;
  }
  writeFileSync(outPath, JSON.stringify(records, null, 2) + "\n");
  console.log(`wrote ${outPath}: ${records.length} adjustments`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
