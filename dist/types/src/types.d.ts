export type { DateInput } from "./dates.js";
/** 公告结果：adjusted = 公告确认调整；unchanged = 公告确认不作调整；unverified = 尚未用发改委公告核对 */
export type WindowOutcome = "adjusted" | "unchanged" | "unverified";
export interface NoticeRef {
    title: string;
    url: string;
}
export interface AdjustmentWindow {
    /** 调价窗口日期，YYYY-MM-DD（北京时间） */
    date: string;
    year: number;
    /** 当年的第几个调价窗口，从 1 开始 */
    round: number;
    /**
     * 窗口日 24 时，即次日 00:00（北京时间）。
     * 《石油价格管理办法》第六条：调价生效时间为调价发布日 24 时。公告确认不作调整时价格不变。
     */
    effectiveAt: string;
    outcome: WindowOutcome;
    /** 是否已用国家发改委公告核对 */
    verified: boolean;
    /** 国家发改委公告；未核对时为 null，不会编造链接 */
    notice: NoticeRef | null;
    /** 同一窗口的其他相关公告（例如临时调控措施说明） */
    relatedNotices?: NoticeRef[];
}
export interface CalendarSource {
    name: string;
    url: string;
}
export interface CalendarData {
    name: string;
    timezone: "Asia/Shanghai";
    rule: {
        name: string;
        description: string;
        workingDaysPerWindow: number;
    };
    /** 推算第一个窗口所用的上一窗口 */
    anchorPreviousWindow: string;
    coverage: {
        from: string;
        to: string;
        years: number[];
    };
    sources: CalendarSource[];
    windows: AdjustmentWindow[];
}
