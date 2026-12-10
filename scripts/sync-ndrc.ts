/**
 * 自动更新：抓取国家发改委“新闻发布”栏目列表，找出成品油价格公告，
 * 只给 data/calendar.json 中已推算出的窗口补充公告；不会新增窗口，也不会编造链接。
 * 用法：npm run sync:ndrc            更新 data/notices.json
 *       npm run sync:ndrc -- --dry-run  只打印，不写文件
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { CalendarData, NoticeRef } from "../src/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIST_URL = "https://www.ndrc.gov.cn/xwdt/xwfb/";
const MAX_PAGES = 40;

interface NoticeEntry extends NoticeRef {
  window: string;
  outcome: "adjusted" | "unchanged";
  related?: NoticeRef[];
}
interface NoticesFile {
  source: NoticeRef;
  anchor: { window: string };
  notices: NoticeEntry[];
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "User-Agent": "chinese-oil-adjustment/0.1 (+calendar sync)" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)));
}

interface ListItem {
  published: string; // YYYY-MM-DD
  title: string;
  url: string;
}

function parseList(html: string, pageUrl: string): ListItem[] {
  const items: ListItem[] = [];
  const re = /<a[^>]*href="([^"]*\/(\d{4})(\d{2})\/t(\d{4})(\d{2})(\d{2})_\d+\.html)"[^>]*>([\s\S]*?)<\/a>/g;
  for (const m of html.matchAll(re)) {
    const titleAttr = /title="([^"]*)"/.exec(m[0])?.[1];
    const title = decodeEntities((titleAttr || m[7]!.replace(/<[^>]+>/g, "")).trim()).replace(/\s+/g, "");
    items.push({
      published: `${m[4]}-${m[5]}-${m[6]}`,
      title,
      url: new URL(m[1]!, pageUrl).href,
    });
  }
  return items;
}

function windowFromTitle(title: string): string | null {
  const m = /(\d{4})年(\d{1,2})月(\d{1,2})日/.exec(title);
  if (!m) return null;
  return `${m[1]}-${m[2]!.padStart(2, "0")}-${m[3]!.padStart(2, "0")}`;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const calendar = JSON.parse(readFileSync(path.join(ROOT, "data/calendar.json"), "utf8")) as CalendarData;
  const noticesPath = path.join(ROOT, "data/notices.json");
  const notices = JSON.parse(readFileSync(noticesPath, "utf8")) as NoticesFile;
  const knownWindows = new Set(calendar.windows.map((w) => w.date));
  const known = new Map(notices.notices.map((n) => [n.window, n]));
  const pending = calendar.windows.filter((w) => !w.verified).map((w) => w.date);
  console.log(`未核对窗口：${pending.join(", ") || "无"}`);

  const earliest = calendar.coverage.from;
  const found = new Map<string, ListItem[]>();
  let pageCount = MAX_PAGES;
  for (let page = 0; page < pageCount; page += 1) {
    const pageUrl = page === 0 ? LIST_URL : new URL(`index_${page}.html`, LIST_URL).href;
    const html = await fetchText(pageUrl);
    if (page === 0) {
      const pc = /createPageHTML\(\s*(\d+)/.exec(html);
      if (pc) pageCount = Math.min(MAX_PAGES, Number(pc[1]));
    }
    const items = parseList(html, pageUrl);
    for (const item of items) {
      if (!/成品油/.test(item.title) || !/(调整|调控)/.test(item.title)) continue;
      const w = windowFromTitle(item.title) ?? item.published;
      if (!found.has(w)) found.set(w, []);
      if (!found.get(w)!.some((x) => x.url === item.url)) found.get(w)!.push(item);
    }
    const oldest = items.map((i) => i.published).sort()[0];
    if (oldest && oldest < earliest && pending.every((p) => p < oldest || found.has(p))) break;
    await sleep(500);
  }

  let changed = 0;
  for (const [w, items] of found) {
    if (!knownWindows.has(w)) {
      if (w >= earliest) console.warn(`公告 ${w} 不在推算窗口内，跳过（可能是规则变化或节假日数据缺失）：${items.map((i) => i.title).join("；")}`);
      continue;
    }
    const primary = items.find((i) => windowFromTitle(i.title) === w) ?? items[0]!;
    const related = items.filter((i) => i !== primary).map((i) => ({ title: i.title, url: i.url }));
    const outcomes = new Set(items.map((i) => (i.title.includes("不作调整") ? "unchanged" : "adjusted")));
    if (outcomes.size > 1) {
      console.warn(`窗口 ${w} 的多条公告结果不一致，跳过：${items.map((i) => i.title).join("；")}`);
      continue;
    }
    const outcome = primary.title.includes("不作调整") ? "unchanged" : "adjusted";
    const existing = known.get(w);
    if (existing) {
      if (existing.outcome !== outcome) {
        console.warn(`窗口 ${w} 已记录为 ${existing.outcome}，本次抓到 ${outcome}，保留原记录，请人工核对`);
      }
      continue;
    }
    const entry: NoticeEntry = { window: w, title: primary.title, url: primary.url, outcome };
    if (related.length) entry.related = related;
    notices.notices.push(entry);
    known.set(w, entry);
    changed += 1;
    console.log(`新增核对：${w} ${outcome} ${primary.title} ${primary.url}`);
  }

  notices.notices.sort((a, b) => a.window.localeCompare(b.window));
  if (changed === 0) console.log("没有新的公告。");
  else if (dryRun) console.log(`dry-run：${changed} 条新公告未写入。`);
  else {
    writeFileSync(noticesPath, JSON.stringify(notices, null, 2) + "\n");
    console.log(`已写入 ${noticesPath}（${changed} 条）。请再运行 npm run build:data 重新生成 calendar.json 和 adjustments.ics。`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
