"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  default: () => src_default,
  getCalendar: () => getCalendar,
  getWindowDetail: () => getWindowDetail,
  isAdjustmentWindow: () => isAdjustmentWindow,
  listAdjustmentWindows: () => listAdjustmentWindows,
  nextAdjustmentWindow: () => nextAdjustmentWindow,
  previousAdjustmentWindow: () => previousAdjustmentWindow
});
module.exports = __toCommonJS(src_exports);

// data/calendar.json
var calendar_default = {
  name: "\u4E2D\u56FD\u6210\u54C1\u6CB9\u8C03\u4EF7\u7A97\u53E3\u65E5\u5386",
  timezone: "Asia/Shanghai",
  rule: {
    name: "\u6BCF 10 \u4E2A\u5DE5\u4F5C\u65E5\u4E00\u4E2A\u8C03\u4EF7\u7A97\u53E3",
    description: "\u4ECE\u4E0A\u4E00\u8C03\u4EF7\u7A97\u53E3\u7684\u6B21\u65E5\u5F00\u59CB\uFF0C\u6309\u56FD\u52A1\u9662\u529E\u516C\u5385\u516C\u5E03\u7684\u653E\u5047\u3001\u8C03\u4F11\u5B89\u6392\u6570\u5DE5\u4F5C\u65E5\uFF08\u5468\u672B\u8C03\u4F11\u4E0A\u73ED\u7B97\u5DE5\u4F5C\u65E5\uFF0C\u5DE5\u4F5C\u65E5\u653E\u5047\u4E0D\u7B97\uFF09\uFF0C\u6570\u6EE1 10 \u4E2A\u5DE5\u4F5C\u65E5\u7684\u90A3\u4E00\u5929\u4E3A\u4E0B\u4E00\u4E2A\u8C03\u4EF7\u7A97\u53E3\u3002\u7A97\u53E3\u65E5\u53EA\u8868\u793A\u8C03\u4EF7\u7A97\u53E3\uFF0C\u4E0D\u8868\u793A\u5F53\u5929\u4E00\u5B9A\u6DA8\u4EF7\u6216\u964D\u4EF7\uFF1B\u662F\u5426\u8C03\u6574\u4EE5\u56FD\u5BB6\u53D1\u6539\u59D4\u516C\u544A\u4E3A\u51C6\u3002",
    workingDaysPerWindow: 10
  },
  anchorPreviousWindow: "2024-12-18",
  coverage: {
    from: "2025-01-02",
    to: "2027-12-28",
    years: [
      2025,
      2026,
      2027
    ]
  },
  sources: [
    {
      name: "\u56FD\u5BB6\u53D1\u5C55\u6539\u9769\u59D4\u5173\u4E8E\u5370\u53D1\u300A\u77F3\u6CB9\u4EF7\u683C\u7BA1\u7406\u529E\u6CD5\uFF08\u8BD5\u884C\uFF09\u300B\u7684\u901A\u77E5\uFF08\u53D1\u6539\u4EF7\u683C\u30142013\u3015624\u53F7\uFF09\u7B2C\u516D\u6761",
      url: "https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=19805"
    },
    {
      name: "\u56FD\u52A1\u9662\u529E\u516C\u5385\u5173\u4E8E2025\u5E74\u90E8\u5206\u8282\u5047\u65E5\u5B89\u6392\u7684\u901A\u77E5\uFF08\u56FD\u529E\u53D1\u660E\u7535\u30142024\u301512\u53F7\uFF09",
      url: "https://www.gov.cn/zhengce/content/202411/content_6986382.htm"
    },
    {
      name: "\u56FD\u52A1\u9662\u529E\u516C\u5385\u5173\u4E8E2026\u5E74\u90E8\u5206\u8282\u5047\u65E5\u5B89\u6392\u7684\u901A\u77E5\uFF08\u56FD\u529E\u53D1\u660E\u7535\u30142025\u30157\u53F7\uFF09",
      url: "https://www.gov.cn/zhengce/content/202511/content_7047090.htm"
    },
    {
      name: "\u56FD\u52A1\u9662\u529E\u516C\u5385\u5173\u4E8E2027\u5E74\u90E8\u5206\u8282\u5047\u65E5\u5B89\u6392\u7684\u901A\u77E5\uFF08\u56FD\u529E\u53D1\u660E\u7535\u30142026\u301510\u53F7\uFF09",
      url: "https://www.gov.cn/zhengce/content/202611/content_7085101.htm"
    },
    {
      name: "\u56FD\u5BB6\u53D1\u5C55\u6539\u9769\u59D4 \u65B0\u95FB\u53D1\u5E03",
      url: "https://www.ndrc.gov.cn/xwdt/xwfb/"
    },
    {
      name: "\u951A\u70B9\u7A97\u53E3\u516C\u544A\uFF1A2024\u5E7412\u670818\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
      url: "https://www.ndrc.gov.cn/xwdt/xwfb/202412/t20241218_1395064.html"
    }
  ],
  windows: [
    {
      date: "2025-01-02",
      year: 2025,
      round: 1,
      effectiveAt: "2025-01-03T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E741\u67082\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202501/t20250102_1395423.html"
      }
    },
    {
      date: "2025-01-16",
      year: 2025,
      round: 2,
      effectiveAt: "2025-01-17T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E741\u670816\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202501/t20250116_1395727.html"
      }
    },
    {
      date: "2025-02-06",
      year: 2025,
      round: 3,
      effectiveAt: "2025-02-07T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E742\u67086\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202502/t20250206_1396007.html"
      }
    },
    {
      date: "2025-02-19",
      year: 2025,
      round: 4,
      effectiveAt: "2025-02-20T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E742\u670819\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202502/t20250219_1396225.html"
      }
    },
    {
      date: "2025-03-05",
      year: 2025,
      round: 5,
      effectiveAt: "2025-03-06T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E743\u67085\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202503/t20250305_1396430.html"
      }
    },
    {
      date: "2025-03-19",
      year: 2025,
      round: 6,
      effectiveAt: "2025-03-20T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E743\u670819\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202503/t20250319_1396715.html"
      }
    },
    {
      date: "2025-04-02",
      year: 2025,
      round: 7,
      effectiveAt: "2025-04-03T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E744\u67082\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250402_1396996.html"
      }
    },
    {
      date: "2025-04-17",
      year: 2025,
      round: 8,
      effectiveAt: "2025-04-18T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E744\u670817\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250417_1397240.html"
      }
    },
    {
      date: "2025-04-30",
      year: 2025,
      round: 9,
      effectiveAt: "2025-05-01T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E744\u670830\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250430_1397516.html"
      }
    },
    {
      date: "2025-05-19",
      year: 2025,
      round: 10,
      effectiveAt: "2025-05-20T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E745\u670819\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202505/t20250519_1397793.html"
      }
    },
    {
      date: "2025-06-03",
      year: 2025,
      round: 11,
      effectiveAt: "2025-06-04T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E746\u67083\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202506/t20250603_1398198.html"
      }
    },
    {
      date: "2025-06-17",
      year: 2025,
      round: 12,
      effectiveAt: "2025-06-18T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E746\u670817\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202506/t20250617_1398486.html"
      }
    },
    {
      date: "2025-07-01",
      year: 2025,
      round: 13,
      effectiveAt: "2025-07-02T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E747\u67081\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250701_1398919.html"
      }
    },
    {
      date: "2025-07-15",
      year: 2025,
      round: 14,
      effectiveAt: "2025-07-16T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E747\u670815\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250715_1399195.html"
      }
    },
    {
      date: "2025-07-29",
      year: 2025,
      round: 15,
      effectiveAt: "2025-07-30T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E747\u670829\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250729_1399467.html"
      }
    },
    {
      date: "2025-08-12",
      year: 2025,
      round: 16,
      effectiveAt: "2025-08-13T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E748\u670812\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202508/t20250812_1399754.html"
      }
    },
    {
      date: "2025-08-26",
      year: 2025,
      round: 17,
      effectiveAt: "2025-08-27T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E748\u670826\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202508/t20250826_1400056.html"
      }
    },
    {
      date: "2025-09-09",
      year: 2025,
      round: 18,
      effectiveAt: "2025-09-10T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E749\u67089\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202509/t20250909_1400343.html"
      }
    },
    {
      date: "2025-09-23",
      year: 2025,
      round: 19,
      effectiveAt: "2025-09-24T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2025\u5E749\u670823\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202509/t20250923_1400624.html"
      }
    },
    {
      date: "2025-10-13",
      year: 2025,
      round: 20,
      effectiveAt: "2025-10-14T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7410\u670813\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202510/t20251013_1400937.html"
      }
    },
    {
      date: "2025-10-27",
      year: 2025,
      round: 21,
      effectiveAt: "2025-10-28T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7410\u670827\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202510/t20251027_1401193.html"
      }
    },
    {
      date: "2025-11-10",
      year: 2025,
      round: 22,
      effectiveAt: "2025-11-11T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7411\u670810\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202511/t20251110_1401464.html"
      }
    },
    {
      date: "2025-11-24",
      year: 2025,
      round: 23,
      effectiveAt: "2025-11-25T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7411\u670824\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202511/t20251124_1401864.html"
      }
    },
    {
      date: "2025-12-08",
      year: 2025,
      round: 24,
      effectiveAt: "2025-12-09T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7412\u67088\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251208_1402287.html"
      }
    },
    {
      date: "2025-12-22",
      year: 2025,
      round: 25,
      effectiveAt: "2025-12-23T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2025\u5E7412\u670822\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251222_1402523.html"
      }
    },
    {
      date: "2026-01-06",
      year: 2026,
      round: 1,
      effectiveAt: "2026-01-07T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2026\u5E741\u67086\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260106_1403050.html"
      }
    },
    {
      date: "2026-01-20",
      year: 2026,
      round: 2,
      effectiveAt: "2026-01-21T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E741\u670820\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260120_1403319.html"
      }
    },
    {
      date: "2026-02-03",
      year: 2026,
      round: 3,
      effectiveAt: "2026-02-04T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E742\u67083\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202602/t20260203_1403566.html"
      }
    },
    {
      date: "2026-02-24",
      year: 2026,
      round: 4,
      effectiveAt: "2026-02-25T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E742\u670824\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202602/t20260224_1403852.html"
      }
    },
    {
      date: "2026-03-09",
      year: 2026,
      round: 5,
      effectiveAt: "2026-03-10T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E743\u67089\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u6309\u673A\u5236\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202603/t20260309_1404075.html"
      }
    },
    {
      date: "2026-03-23",
      year: 2026,
      round: 6,
      effectiveAt: "2026-03-24T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E743\u670823\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202603/t20260323_1404295.html"
      },
      relatedNotices: [
        {
          title: "\u56FD\u5BB6\u5BF9\u6210\u54C1\u6CB9\u4EF7\u683C\u91C7\u53D6\u4E34\u65F6\u8C03\u63A7\u63AA\u65BD",
          url: "https://www.ndrc.gov.cn/xwdt/xwfb/202603/t20260323_1404296.html"
        }
      ]
    },
    {
      date: "2026-04-07",
      year: 2026,
      round: 7,
      effectiveAt: "2026-04-08T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E744\u67087\u65E5\u56FD\u5BB6\u7EE7\u7EED\u5B9E\u65BD\u8C03\u63A7\uFF0C\u6210\u54C1\u6CB9\u4EF7\u683C\u9002\u5F53\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202604/t20260407_1404528.html"
      }
    },
    {
      date: "2026-04-21",
      year: 2026,
      round: 8,
      effectiveAt: "2026-04-22T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E744\u670821\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u4E0B\u8C03",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202604/t20260421_1404789.html"
      }
    },
    {
      date: "2026-05-08",
      year: 2026,
      round: 9,
      effectiveAt: "2026-05-09T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E745\u67088\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202605/t20260508_1405100.html"
      }
    },
    {
      date: "2026-05-21",
      year: 2026,
      round: 10,
      effectiveAt: "2026-05-22T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E745\u670821\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202605/t20260521_1405346.html"
      }
    },
    {
      date: "2026-06-04",
      year: 2026,
      round: 11,
      effectiveAt: "2026-06-05T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E746\u67084\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202606/t20260604_1405695.html"
      }
    },
    {
      date: "2026-06-18",
      year: 2026,
      round: 12,
      effectiveAt: "2026-06-19T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E746\u670818\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202606/t20260618_1405957.html"
      }
    },
    {
      date: "2026-07-03",
      year: 2026,
      round: 13,
      effectiveAt: "2026-07-04T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E747\u67083\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260703_1406245.html"
      }
    },
    {
      date: "2026-07-17",
      year: 2026,
      round: 14,
      effectiveAt: "2026-07-18T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E747\u670817\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260717_1406559.html"
      }
    },
    {
      date: "2026-07-31",
      year: 2026,
      round: 15,
      effectiveAt: "2026-08-01T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E747\u670831\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260731_1406853.html"
      }
    },
    {
      date: "2026-08-14",
      year: 2026,
      round: 16,
      effectiveAt: "2026-08-15T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E748\u670814\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202608/t20260814_1406999.html"
      }
    },
    {
      date: "2026-08-28",
      year: 2026,
      round: 17,
      effectiveAt: "2026-08-29T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E748\u670828\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202608/t20260828_1407254.html"
      }
    },
    {
      date: "2026-09-11",
      year: 2026,
      round: 18,
      effectiveAt: "2026-09-12T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E749\u670811\u65E5\u56FD\u5BB6\u5BF9\u6210\u54C1\u6CB9\u4EF7\u683C\u5B9E\u65BD\u8C03\u63A7",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202609/t20260911_1407564.html"
      }
    },
    {
      date: "2026-09-24",
      year: 2026,
      round: 19,
      effectiveAt: "2026-09-25T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E749\u670824\u65E5\u56FD\u5BB6\u7EE7\u7EED\u5B9E\u65BD\u8C03\u63A7\uFF0C\u6210\u54C1\u6CB9\u4EF7\u683C\u9002\u5F53\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202609/t20260924_1407824.html"
      }
    },
    {
      date: "2026-10-15",
      year: 2026,
      round: 20,
      effectiveAt: "2026-10-16T00:00:00+08:00",
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2026\u5E7410\u670815\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202610/t20261015_1408170.html"
      }
    },
    {
      date: "2026-10-29",
      year: 2026,
      round: 21,
      effectiveAt: "2026-10-30T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E7410\u670829\u65E5\u56FD\u5BB6\u518D\u6B21\u5B9E\u65BD\u8C03\u63A7\uFF0C\u6210\u54C1\u6CB9\u4EF7\u683C\u9002\u5F53\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202610/t20261029_1408449.html"
      }
    },
    {
      date: "2026-11-12",
      year: 2026,
      round: 22,
      effectiveAt: "2026-11-13T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E7411\u670812\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202611/t20261112_1408795.html"
      }
    },
    {
      date: "2026-11-26",
      year: 2026,
      round: 23,
      effectiveAt: "2026-11-27T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E7411\u670826\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202611/t20261126_1409082.html"
      }
    },
    {
      date: "2026-12-10",
      year: 2026,
      round: 24,
      effectiveAt: "2026-12-11T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2026-12-24",
      year: 2026,
      round: 25,
      effectiveAt: "2026-12-25T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-01-08",
      year: 2027,
      round: 1,
      effectiveAt: "2027-01-09T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-01-22",
      year: 2027,
      round: 2,
      effectiveAt: "2027-01-23T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-02-04",
      year: 2027,
      round: 3,
      effectiveAt: "2027-02-05T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-02-25",
      year: 2027,
      round: 4,
      effectiveAt: "2027-02-26T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-03-11",
      year: 2027,
      round: 5,
      effectiveAt: "2027-03-12T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-03-25",
      year: 2027,
      round: 6,
      effectiveAt: "2027-03-26T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-04-09",
      year: 2027,
      round: 7,
      effectiveAt: "2027-04-10T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-04-23",
      year: 2027,
      round: 8,
      effectiveAt: "2027-04-24T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-05-11",
      year: 2027,
      round: 9,
      effectiveAt: "2027-05-12T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-05-25",
      year: 2027,
      round: 10,
      effectiveAt: "2027-05-26T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-06-08",
      year: 2027,
      round: 11,
      effectiveAt: "2027-06-09T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-06-23",
      year: 2027,
      round: 12,
      effectiveAt: "2027-06-24T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-07-07",
      year: 2027,
      round: 13,
      effectiveAt: "2027-07-08T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-07-21",
      year: 2027,
      round: 14,
      effectiveAt: "2027-07-22T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-08-04",
      year: 2027,
      round: 15,
      effectiveAt: "2027-08-05T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-08-18",
      year: 2027,
      round: 16,
      effectiveAt: "2027-08-19T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-09-01",
      year: 2027,
      round: 17,
      effectiveAt: "2027-09-02T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-09-16",
      year: 2027,
      round: 18,
      effectiveAt: "2027-09-17T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-09-29",
      year: 2027,
      round: 19,
      effectiveAt: "2027-09-30T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-10-19",
      year: 2027,
      round: 20,
      effectiveAt: "2027-10-20T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-11-02",
      year: 2027,
      round: 21,
      effectiveAt: "2027-11-03T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-11-16",
      year: 2027,
      round: 22,
      effectiveAt: "2027-11-17T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-11-30",
      year: 2027,
      round: 23,
      effectiveAt: "2027-12-01T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-12-14",
      year: 2027,
      round: 24,
      effectiveAt: "2027-12-15T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    },
    {
      date: "2027-12-28",
      year: 2027,
      round: 25,
      effectiveAt: "2027-12-29T00:00:00+08:00",
      outcome: "unverified",
      verified: false,
      notice: null
    }
  ]
};

// src/dates.ts
var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
function toUtcMs(iso) {
  const m = DATE_RE.exec(iso);
  if (!m) throw new RangeError(`\u65E5\u671F\u683C\u5F0F\u5E94\u4E3A YYYY-MM-DD\uFF0C\u6536\u5230\uFF1A${JSON.stringify(iso)}`);
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const ms = Date.UTC(y, mo - 1, d);
  const back = new Date(ms);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) {
    throw new RangeError(`\u65E0\u6548\u65E5\u671F\uFF1A${iso}`);
  }
  return ms;
}
var shanghaiFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
function normalizeDate(input) {
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) throw new RangeError("\u65E0\u6548\u7684 Date \u5BF9\u8C61");
    const parts = shanghaiFormatter.formatToParts(input);
    const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
    return `${get("year")}-${get("month")}-${get("day")}`;
  }
  if (typeof input !== "string") {
    throw new TypeError("\u65E5\u671F\u53C2\u6570\u5E94\u4E3A YYYY-MM-DD \u5B57\u7B26\u4E32\u6216 Date \u5BF9\u8C61");
  }
  toUtcMs(input);
  return input;
}

// src/index.ts
var calendar = calendar_default;
var windows = calendar.windows;
var byDate = new Map(windows.map((w) => [w.date, w]));
function clone(w) {
  return {
    ...w,
    notice: w.notice ? { ...w.notice } : null,
    ...w.relatedNotices ? { relatedNotices: w.relatedNotices.map((n) => ({ ...n })) } : {}
  };
}
function isAdjustmentWindow(date) {
  return byDate.has(normalizeDate(date));
}
function nextAdjustmentWindow(date) {
  const iso = normalizeDate(date);
  for (const w of windows) {
    if (w.date >= iso) return clone(w);
  }
  return null;
}
function previousAdjustmentWindow(date) {
  const iso = normalizeDate(date);
  for (let i = windows.length - 1; i >= 0; i -= 1) {
    const w = windows[i];
    if (w.date < iso) return clone(w);
  }
  return null;
}
function getWindowDetail(date) {
  const w = byDate.get(normalizeDate(date));
  return w ? clone(w) : null;
}
function listAdjustmentWindows(year) {
  return windows.filter((w) => year === void 0 || w.year === year).map(clone);
}
function getCalendar() {
  return JSON.parse(JSON.stringify(calendar));
}
var src_default = {
  isAdjustmentWindow,
  nextAdjustmentWindow,
  previousAdjustmentWindow,
  getWindowDetail,
  listAdjustmentWindows,
  getCalendar
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCalendar,
  getWindowDetail,
  isAdjustmentWindow,
  listAdjustmentWindows,
  nextAdjustmentWindow,
  previousAdjustmentWindow
});
