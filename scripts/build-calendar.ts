/**
 * 根据 data/holidays/*.json（国务院办公厅节假日安排）和锚点窗口，按“每 10 个工作日”规则推算调价窗口，
 * 再用 data/notices.json（已在国家发改委网站找到的公告）逐个核对，生成 data/calendar.json。
 * 没有公告的窗口标为 unverified，notice 为 null。
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildHolidayCalendar, deriveWindows, type HolidayDay } from "../src/generate";
import { nextMidnightBeijing } from "../src/dates";
import type { AdjustmentWindow, CalendarData, CalendarSource, NoticeRef, WindowOutcome } from "../src/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

interface HolidayFile {
  year: number;
  source: CalendarSource;
  days: HolidayDay[];
}

interface NoticeEntry extends NoticeRef {
  window: string;
  outcome: "adjusted" | "unchanged";
  related?: NoticeRef[];
}

interface NoticesFile {
  source: CalendarSource;
  anchor: { window: string };
  notices: NoticeEntry[];
}

const RULE_SOURCE: CalendarSource = {
  name: "国家发展改革委关于印发《石油价格管理办法（试行）》的通知（发改价格〔2013〕624号）第六条",
  url: "https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=19805",
};

export function buildCalendar(): CalendarData {
  const holidayDir = path.join(ROOT, "data/holidays");
  const holidayFiles: HolidayFile[] = readdirSync(holidayDir)
    .filter((f) => /^\d{4}\.json$/.test(f))
    .sort()
    .map((f) => JSON.parse(readFileSync(path.join(holidayDir, f), "utf8")) as HolidayFile);
  const notices = JSON.parse(readFileSync(path.join(ROOT, "data/notices.json"), "utf8")) as NoticesFile;

  const years = holidayFiles.map((f) => f.year);
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);
  const cal = buildHolidayCalendar(holidayFiles);
  const dates = deriveWindows(notices.anchor.window, firstYear, lastYear, cal);

  const noticeByWindow = new Map(notices.notices.map((n) => [n.window, n]));
  const generated = new Set(dates);
  const unmatchedNotices = notices.notices
    .map((n) => n.window)
    .filter((w) => w !== notices.anchor.window && !generated.has(w));
  if (unmatchedNotices.length > 0) {
    throw new Error(
      `以下发改委公告日期不是按规则推算出的窗口，请人工核对节假日数据或规则：${unmatchedNotices.join(", ")}`,
    );
  }

  const rounds = new Map<number, number>();
  const windows: AdjustmentWindow[] = dates.map((date) => {
    const year = Number(date.slice(0, 4));
    const round = (rounds.get(year) ?? 0) + 1;
    rounds.set(year, round);
    const n = noticeByWindow.get(date);
    const outcome: WindowOutcome = n ? n.outcome : "unverified";
    const entry: AdjustmentWindow = {
      date,
      year,
      round,
      effectiveAt: nextMidnightBeijing(date),
      outcome,
      verified: Boolean(n),
      notice: n ? { title: n.title, url: n.url } : null,
    };
    if (n?.related?.length) entry.relatedNotices = n.related.map((r) => ({ ...r }));
    return entry;
  });

  const anchor = noticeByWindow.get(notices.anchor.window);
  return {
    name: "中国成品油调价窗口日历",
    timezone: "Asia/Shanghai",
    rule: {
      name: "每 10 个工作日一个调价窗口",
      description:
        "从上一调价窗口的次日开始，按国务院办公厅公布的放假、调休安排数工作日（周末调休上班算工作日，工作日放假不算），数满 10 个工作日的那一天为下一个调价窗口。窗口日只表示调价窗口，不表示当天一定涨价或降价；是否调整以国家发改委公告为准。",
      workingDaysPerWindow: 10,
    },
    anchorPreviousWindow: notices.anchor.window,
    coverage: { from: windows[0]!.date, to: windows[windows.length - 1]!.date, years },
    sources: [
      RULE_SOURCE,
      ...holidayFiles.map((f) => f.source),
      notices.source,
      ...(anchor ? [{ name: `锚点窗口公告：${anchor.title}`, url: anchor.url }] : []),
    ],
    windows,
  };
}

const isMain = process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const calendar = buildCalendar();
  const out = path.join(ROOT, "data/calendar.json");
  writeFileSync(out, JSON.stringify(calendar, null, 2) + "\n");
  const verified = calendar.windows.filter((w) => w.verified).length;
  console.log(`wrote ${out}: ${calendar.windows.length} windows, ${verified} verified by NDRC notices`);
}
