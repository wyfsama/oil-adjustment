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
  adviseRefuel: () => adviseRefuel,
  default: () => src_default,
  getCalendar: () => getCalendar,
  getNationalAdjustment: () => getNationalAdjustment,
  getRetailPrice: () => getRetailPrice,
  getRetailTable: () => getRetailTable,
  getWindowDetail: () => getWindowDetail2,
  isAdjustmentWindow: () => isAdjustmentWindow,
  listAdjustmentWindows: () => listAdjustmentWindows,
  listNationalAdjustments: () => listNationalAdjustments,
  listProvinces: () => listProvinces,
  nextAdjustmentWindow: () => nextAdjustmentWindow2,
  parseNationalAdjustment: () => parseNationalAdjustment,
  previousAdjustmentWindow: () => previousAdjustmentWindow2,
  yuanFromCents: () => yuanFromCents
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
      outcome: "unchanged",
      verified: true,
      notice: {
        title: "2026\u5E7412\u670810\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u4E0D\u4F5C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261210_1410525.html"
      }
    },
    {
      date: "2026-12-24",
      year: 2026,
      round: 25,
      effectiveAt: "2026-12-25T00:00:00+08:00",
      outcome: "adjusted",
      verified: true,
      notice: {
        title: "2026\u5E7412\u670824\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
        url: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html"
      }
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
var DAY_MS = 864e5;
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
function addDays(iso, days) {
  return new Date(toUtcMs(iso) + days * DAY_MS).toISOString().slice(0, 10);
}

// data/retail-prices.json
var retail_prices_default = {
  asOfWindow: "2026-12-24",
  effectiveAt: "2026-12-25T00:00:00+08:00",
  note: "\u5404\u5730\u53D1\u6539\u59D4\u516C\u5E03\u7684\u6700\u9AD8\u96F6\u552E\u9650\u4EF7\uFF0C\u5355\u4F4D\u4E3A\u5143/\u5347\u3002\u52A0\u6CB9\u7AD9\u53EF\u5728\u9650\u4EF7\u4EE5\u4E0B\u81EA\u4E3B\u5B9A\u4EF7\u3002\u56DB\u5DDD\u5C55\u793A\u4E00\u4EF7\u533A\uFF08\u542B\u6210\u90FD\uFF09\u3002\u672C\u8868\u81EA 2026-12-24 24 \u65F6\u8D77\u6267\u884C\uFF0C\u5BF9\u5E94\u56FD\u5BB6\u53D1\u6539\u59D4\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03 275 \u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03 270 \u5143\u3002",
  nationalAverageChangeYuanPerLiter: {
    "92": -0.22,
    "95": -0.23,
    "0": -0.23
  },
  sources: [
    {
      name: "\u56FD\u5BB6\u53D1\u5C55\u6539\u9769\u59D4\uFF1A2026\u5E7412\u670824\u65E5\u56FD\u5185\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
      url: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html"
    },
    {
      name: "\u5317\u4EAC\u5E02\u53D1\u5C55\u548C\u6539\u9769\u59D4\u5458\u4F1A\uFF1A\u672C\u5E02\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
      url: "https://fgw.beijing.gov.cn/fgwzwgk/2024zcwj/bwqtwj/202612/t20261224_5015006.htm"
    },
    {
      name: "\u4E0A\u6D77\u5E02\u53D1\u5C55\u548C\u6539\u9769\u59D4\u5458\u4F1A\u5173\u4E8E\u8F66\u7528\u6C7D\u3001\u67F4\u6CB9\u4EF7\u683C\u7684\u901A\u77E5",
      url: "https://www.shanghai.gov.cn/nw17239/20261225/eae2352360264713a806cbb8fdce5359.html"
    },
    {
      name: "\u6C5F\u82CF\u7701\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574\u516C\u544A\uFF08\u82CF\u5DDE\u5E02\u53D1\u6539\u59D4\u8F6C\u8F7D\uFF09",
      url: "https://fg.suzhou.gov.cn/szfgw/ggl/202612/f91f8c96d2b5431c9d5f22cbb8d2ceb3.shtml"
    },
    {
      name: "\u5E7F\u4E1C\u7701\u53D1\u5C55\u548C\u6539\u9769\u59D4\u5458\u4F1A\uFF1A\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
      url: "https://drc.gd.gov.cn/spjg/content/post_5009415.html"
    },
    {
      name: "\u6E56\u5317\u7701\u53D1\u5C55\u548C\u6539\u9769\u59D4\u5458\u4F1A\uFF1A\u6210\u54C1\u6CB9\u4EF7\u683C\u8C03\u6574",
      url: "https://fgw.hubei.gov.cn/fbjd/zc/zcwj/gg/202612/t20261224_6153247.shtml"
    }
  ],
  provinces: [
    { id: "beijing", name: "\u5317\u4EAC", centsPerLiter: { "92": 780, "95": 830, "0": 750 }, source: "https://fgw.beijing.gov.cn/fgwzwgk/2024zcwj/bwqtwj/202612/t20261224_5015006.htm" },
    { id: "tianjin", name: "\u5929\u6D25", centsPerLiter: { "92": 779, "95": 823, "0": 746 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "hebei", name: "\u6CB3\u5317", centsPerLiter: { "92": 779, "95": 823, "0": 746 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "shanxi", name: "\u5C71\u897F", centsPerLiter: { "92": 774, "95": 836, "0": 752 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "neimenggu", name: "\u5185\u8499\u53E4", centsPerLiter: { "92": 780, "95": 828, "0": 731 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "liaoning", name: "\u8FBD\u5B81", centsPerLiter: { "92": 786, "95": 840, "0": 735 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "jilin", name: "\u5409\u6797", centsPerLiter: { "92": 776, "95": 837, "0": 737 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "heilongjiang", name: "\u9ED1\u9F99\u6C5F", centsPerLiter: { "92": 782, "95": 835, "0": 730 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "shanghai", name: "\u4E0A\u6D77", centsPerLiter: { "92": 776, "95": 826, "0": 744 }, source: "https://www.shanghai.gov.cn/nw17239/20261225/eae2352360264713a806cbb8fdce5359.html" },
    { id: "jiangsu", name: "\u6C5F\u82CF", centsPerLiter: { "92": 777, "95": 826, "0": 742 }, previousCentsPerLiter: { "92": 799, "95": 849, "0": 765 }, source: "https://fg.suzhou.gov.cn/szfgw/ggl/202612/f91f8c96d2b5431c9d5f22cbb8d2ceb3.shtml", previousSource: "http://fg.suzhou.gov.cn/szfgw/ggl/202611/ece9fd82cb0641f2a9610b99c299a854.shtml" },
    { id: "zhejiang", name: "\u6D59\u6C5F", centsPerLiter: { "92": 777, "95": 826, "0": 744 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "anhui", name: "\u5B89\u5FBD", centsPerLiter: { "92": 775, "95": 829, "0": 749 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "fujian", name: "\u798F\u5EFA", centsPerLiter: { "92": 776, "95": 829, "0": 745 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "jiangxi", name: "\u6C5F\u897F", centsPerLiter: { "92": 776, "95": 833, "0": 750 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "shandong", name: "\u5C71\u4E1C", centsPerLiter: { "92": 776, "95": 832, "0": 737 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "henan", name: "\u6CB3\u5357", centsPerLiter: { "92": 780, "95": 833, "0": 744 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "hubei", name: "\u6E56\u5317", centsPerLiter: { "92": 781, "95": 836, "0": 745 }, source: "https://fgw.hubei.gov.cn/fbjd/zc/zcwj/gg/202612/t20261224_6153247.shtml" },
    { id: "hunan", name: "\u6E56\u5357", centsPerLiter: { "92": 775, "95": 823, "0": 752 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "guangdong", name: "\u5E7F\u4E1C", centsPerLiter: { "92": 782, "95": 847, "0": 746 }, source: "https://drc.gd.gov.cn/spjg/content/post_5009415.html" },
    { id: "guangxi", name: "\u5E7F\u897F", centsPerLiter: { "92": 785, "95": 849, "0": 751 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "hainan", name: "\u6D77\u5357", centsPerLiter: { "92": 891, "95": 946, "0": 754 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "chongqing", name: "\u91CD\u5E86", centsPerLiter: { "92": 786, "95": 830, "0": 752 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "sichuan", name: "\u56DB\u5DDD", centsPerLiter: { "92": 789, "95": 843, "0": 750 }, source: "https://fgw.sc.gov.cn/sfgw/tzgg/2026/12/24/23d75da8fdd2421eb1fa1cd4fa31ad2b.shtml", zoneNote: "\u4E00\u4EF7\u533A\uFF0C\u542B\u6210\u90FD\uFF1B\u5176\u4ED6\u4EF7\u533A\u9650\u4EF7\u66F4\u9AD8" },
    { id: "guizhou", name: "\u8D35\u5DDE", centsPerLiter: { "92": 793, "95": 837, "0": 756 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "yunnan", name: "\u4E91\u5357", centsPerLiter: { "92": 794, "95": 852, "0": 753 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "xizang", name: "\u897F\u85CF", centsPerLiter: { "92": 867, "95": 917, "0": 800 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "shaanxi", name: "\u9655\u897F", centsPerLiter: { "92": 768, "95": 811, "0": 735 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "gansu", name: "\u7518\u8083", centsPerLiter: { "92": 779, "95": 832, "0": 736 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "qinghai", name: "\u9752\u6D77", centsPerLiter: { "92": 775, "95": 831, "0": 738 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "ningxia", name: "\u5B81\u590F", centsPerLiter: { "92": 770, "95": 813, "0": 734 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" },
    { id: "xinjiang", name: "\u65B0\u7586", centsPerLiter: { "92": 762, "95": 815, "0": 724 }, source: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html" }
  ]
};

// data/price-changes.json
var price_changes_default = [
  {
    window: "2025-01-02",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202501/t20250102_1395423.html",
    direction: "up",
    gasolineYuanPerTon: 70,
    dieselYuanPerTon: 70,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C0370\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C0370\u5143"
  },
  {
    window: "2025-01-16",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202501/t20250116_1395727.html",
    direction: "up",
    gasolineYuanPerTon: 340,
    dieselYuanPerTon: 325,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03340\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03325\u5143"
  },
  {
    window: "2025-02-06",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202502/t20250206_1396007.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-02-19",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202502/t20250219_1396225.html",
    direction: "down",
    gasolineYuanPerTon: -170,
    dieselYuanPerTon: -160,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03170\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03160\u5143"
  },
  {
    window: "2025-03-05",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202503/t20250305_1396430.html",
    direction: "down",
    gasolineYuanPerTon: -135,
    dieselYuanPerTon: -130,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03135\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03130\u5143"
  },
  {
    window: "2025-03-19",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202503/t20250319_1396715.html",
    direction: "down",
    gasolineYuanPerTon: -280,
    dieselYuanPerTon: -270,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03280\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03270\u5143"
  },
  {
    window: "2025-04-02",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250402_1396996.html",
    direction: "up",
    gasolineYuanPerTon: 230,
    dieselYuanPerTon: 220,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03230\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03220\u5143"
  },
  {
    window: "2025-04-17",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250417_1397240.html",
    direction: "down",
    gasolineYuanPerTon: -480,
    dieselYuanPerTon: -465,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03480\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03465\u5143"
  },
  {
    window: "2025-04-30",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202504/t20250430_1397516.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-05-19",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202505/t20250519_1397793.html",
    direction: "down",
    gasolineYuanPerTon: -230,
    dieselYuanPerTon: -220,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03230\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03220\u5143"
  },
  {
    window: "2025-06-03",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202506/t20250603_1398198.html",
    direction: "up",
    gasolineYuanPerTon: 65,
    dieselYuanPerTon: 60,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C0365\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C0360\u5143"
  },
  {
    window: "2025-06-17",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202506/t20250617_1398486.html",
    direction: "up",
    gasolineYuanPerTon: 260,
    dieselYuanPerTon: 255,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03260\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03255\u5143"
  },
  {
    window: "2025-07-01",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250701_1398919.html",
    direction: "up",
    gasolineYuanPerTon: 235,
    dieselYuanPerTon: 225,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03235\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03225\u5143"
  },
  {
    window: "2025-07-15",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250715_1399195.html",
    direction: "down",
    gasolineYuanPerTon: -130,
    dieselYuanPerTon: -125,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03130\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03125\u5143"
  },
  {
    window: "2025-07-29",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202507/t20250729_1399467.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-08-12",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202508/t20250812_1399754.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-08-26",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202508/t20250826_1400056.html",
    direction: "down",
    gasolineYuanPerTon: -180,
    dieselYuanPerTon: -175,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03180\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03175\u5143"
  },
  {
    window: "2025-09-09",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202509/t20250909_1400343.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-09-23",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202509/t20250923_1400624.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2025-10-13",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202510/t20251013_1400937.html",
    direction: "down",
    gasolineYuanPerTon: -75,
    dieselYuanPerTon: -70,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C0375\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C0370\u5143"
  },
  {
    window: "2025-10-27",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202510/t20251027_1401193.html",
    direction: "down",
    gasolineYuanPerTon: -265,
    dieselYuanPerTon: -255,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03265\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03255\u5143"
  },
  {
    window: "2025-11-10",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202511/t20251110_1401464.html",
    direction: "up",
    gasolineYuanPerTon: 125,
    dieselYuanPerTon: 120,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03125\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03120\u5143"
  },
  {
    window: "2025-11-24",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202511/t20251124_1401864.html",
    direction: "down",
    gasolineYuanPerTon: -70,
    dieselYuanPerTon: -65,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C0370\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C0365\u5143"
  },
  {
    window: "2025-12-08",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251208_1402287.html",
    direction: "down",
    gasolineYuanPerTon: -55,
    dieselYuanPerTon: -55,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C0355\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C0355\u5143"
  },
  {
    window: "2025-12-22",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251222_1402523.html",
    direction: "down",
    gasolineYuanPerTon: -170,
    dieselYuanPerTon: -165,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03170\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03165\u5143"
  },
  {
    window: "2026-01-06",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260106_1403050.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2026-01-20",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260120_1403319.html",
    direction: "up",
    gasolineYuanPerTon: 85,
    dieselYuanPerTon: 85,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C0385\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C0385\u5143"
  },
  {
    window: "2026-02-03",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202602/t20260203_1403566.html",
    direction: "up",
    gasolineYuanPerTon: 205,
    dieselYuanPerTon: 195,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03205\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03195\u5143"
  },
  {
    window: "2026-02-24",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202602/t20260224_1403852.html",
    direction: "up",
    gasolineYuanPerTon: 175,
    dieselYuanPerTon: 170,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03175\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03170\u5143"
  },
  {
    window: "2026-03-09",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202603/t20260309_1404075.html",
    direction: "up",
    gasolineYuanPerTon: 695,
    dieselYuanPerTon: 670,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03695\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03670\u5143"
  },
  {
    window: "2026-03-23",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202603/t20260323_1404295.html",
    direction: "up",
    gasolineYuanPerTon: 1160,
    dieselYuanPerTon: 1115,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C031160\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C031115\u5143"
  },
  {
    window: "2026-04-07",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202604/t20260407_1404528.html",
    direction: "up",
    gasolineYuanPerTon: 420,
    dieselYuanPerTon: 400,
    regulated: true,
    summary: "\u8C03\u63A7\u540E\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03420\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03400\u5143"
  },
  {
    window: "2026-04-21",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202604/t20260421_1404789.html",
    direction: "down",
    gasolineYuanPerTon: -555,
    dieselYuanPerTon: -530,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03555\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03530\u5143"
  },
  {
    window: "2026-05-08",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202605/t20260508_1405100.html",
    direction: "up",
    gasolineYuanPerTon: 320,
    dieselYuanPerTon: 310,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03320\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03310\u5143"
  },
  {
    window: "2026-05-21",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202605/t20260521_1405346.html",
    direction: "up",
    gasolineYuanPerTon: 75,
    dieselYuanPerTon: 70,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C0375\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C0370\u5143"
  },
  {
    window: "2026-06-04",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202606/t20260604_1405695.html",
    direction: "down",
    gasolineYuanPerTon: -525,
    dieselYuanPerTon: -505,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03525\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03505\u5143"
  },
  {
    window: "2026-06-18",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202606/t20260618_1405957.html",
    direction: "down",
    gasolineYuanPerTon: -515,
    dieselYuanPerTon: -495,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03515\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03495\u5143"
  },
  {
    window: "2026-07-03",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260703_1406245.html",
    direction: "down",
    gasolineYuanPerTon: -950,
    dieselYuanPerTon: -915,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03950\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03915\u5143"
  },
  {
    window: "2026-07-17",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260717_1406559.html",
    direction: "up",
    gasolineYuanPerTon: 300,
    dieselYuanPerTon: 290,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03300\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03290\u5143"
  },
  {
    window: "2026-07-31",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202607/t20260731_1406853.html",
    direction: "up",
    gasolineYuanPerTon: 685,
    dieselYuanPerTon: 655,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03685\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03655\u5143"
  },
  {
    window: "2026-08-14",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202608/t20260814_1406999.html",
    direction: "down",
    gasolineYuanPerTon: -230,
    dieselYuanPerTon: -220,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03230\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03220\u5143"
  },
  {
    window: "2026-08-28",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202608/t20260828_1407254.html",
    direction: "up",
    gasolineYuanPerTon: 375,
    dieselYuanPerTon: 360,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03375\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03360\u5143"
  },
  {
    window: "2026-09-11",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202609/t20260911_1407564.html",
    direction: "up",
    gasolineYuanPerTon: 260,
    dieselYuanPerTon: 250,
    regulated: true,
    summary: "\u8C03\u63A7\u540E\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03260\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03250\u5143"
  },
  {
    window: "2026-09-24",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202609/t20260924_1407824.html",
    direction: "up",
    gasolineYuanPerTon: 395,
    dieselYuanPerTon: 385,
    regulated: true,
    summary: "\u8C03\u63A7\u540E\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03395\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03385\u5143"
  },
  {
    window: "2026-10-15",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202610/t20261015_1408170.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2026-10-29",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202610/t20261029_1408449.html",
    direction: "up",
    gasolineYuanPerTon: 345,
    dieselYuanPerTon: 335,
    regulated: true,
    summary: "\u8C03\u63A7\u540E\u6C7D\u6CB9\u6BCF\u5428\u4E0A\u8C03345\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0A\u8C03335\u5143"
  },
  {
    window: "2026-11-12",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202611/t20261112_1408795.html",
    direction: "down",
    gasolineYuanPerTon: -645,
    dieselYuanPerTon: -625,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03645\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03625\u5143"
  },
  {
    window: "2026-11-26",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202611/t20261126_1409082.html",
    direction: "down",
    gasolineYuanPerTon: -440,
    dieselYuanPerTon: -425,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03440\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03425\u5143"
  },
  {
    window: "2026-12-10",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261210_1410525.html",
    direction: "flat",
    gasolineYuanPerTon: 0,
    dieselYuanPerTon: 0,
    regulated: false,
    summary: "\u4E0D\u4F5C\u8C03\u6574"
  },
  {
    window: "2026-12-24",
    noticeUrl: "https://www.ndrc.gov.cn/xwdt/xwfb/202612/t20261224_1410806.html",
    direction: "down",
    gasolineYuanPerTon: -275,
    dieselYuanPerTon: -270,
    regulated: false,
    summary: "\u6C7D\u6CB9\u6BCF\u5428\u4E0B\u8C03275\u5143\u3001\u67F4\u6CB9\u6BCF\u5428\u4E0B\u8C03270\u5143"
  }
];

// src/prices.ts
var retail = retail_prices_default;
var changes = price_changes_default;
var changeByWindow = new Map(changes.map((c) => [c.window, c]));
var provinceById = new Map(retail.provinces.map((p) => [p.id, p]));
function listProvinces() {
  return retail.provinces.map((p) => ({ id: p.id, name: p.name, ...p.zoneNote ? { zoneNote: p.zoneNote } : {} }));
}
function getRetailTable() {
  return JSON.parse(JSON.stringify(retail));
}
function getNationalAdjustment(windowDate) {
  const c = changeByWindow.get(windowDate);
  return c ? { ...c } : null;
}
function listNationalAdjustments() {
  return changes.map((c) => ({ ...c }));
}
function getRetailPrice(provinceId, at = /* @__PURE__ */ new Date()) {
  const province = provinceById.get(provinceId);
  if (!province) return null;
  const instant = at instanceof Date ? at : /* @__PURE__ */ new Date(`${normalizeDate(at)}T12:00:00+08:00`);
  if (Number.isNaN(instant.getTime())) throw new RangeError("\u65E0\u6548\u65F6\u95F4");
  if (instant.getTime() < Date.parse(retail.effectiveAt)) return null;
  return {
    ...province,
    centsPerLiter: { ...province.centsPerLiter }
  };
}
function yuanFromCents(cents) {
  return (cents / 100).toFixed(2);
}

// src/advice.ts
function listKnownProvince(id) {
  return listProvinces().some((p) => p.id === id);
}
var windows = calendar_default.windows;
function getWindowDetail(date) {
  return windows.find((w) => w.date === date) ?? null;
}
function nextAdjustmentWindow(date) {
  return windows.find((w) => w.date >= date) ?? null;
}
function previousAdjustmentWindow(date) {
  for (let i = windows.length - 1; i >= 0; i -= 1) {
    if (windows[i].date < date) return windows[i];
  }
  return null;
}
function priceText(grade, yuan) {
  return yuan ? `\u5F53\u524D${grade}\u53F7\u6700\u9AD8\u96F6\u552E\u9650\u4EF7 ${yuan} \u5143/\u5347\u3002` : "\u8FD9\u4E00\u5929\u7684\u5F53\u5730\u5347\u4EF7\u672A\u5B8C\u6574\u6536\u5F55\u3002";
}
function shanghaiDate(at) {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const parts = fmt.formatToParts(at);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
function adviseRefuel(input) {
  const grade = input.grade ?? "92";
  const liters = input.liters ?? 50;
  if (!Number.isFinite(liters) || liters <= 0) throw new RangeError("\u52A0\u6CB9\u5347\u6570\u5E94\u5927\u4E8E 0");
  const at = input.at ?? /* @__PURE__ */ new Date();
  const date = shanghaiDate(at);
  const price = getRetailPrice(input.provinceId, at);
  const currentYuanPerLiter = price ? yuanFromCents(price.centsPerLiter[grade]) : null;
  const todayWindow = getWindowDetail(date);
  const upcoming = nextAdjustmentWindow(date);
  const previous = previousAdjustmentWindow(date);
  const base = {
    provinceId: input.provinceId,
    grade,
    liters,
    currentYuanPerLiter,
    nextWindow: upcoming?.date ?? null,
    effectiveAt: upcoming?.effectiveAt ?? null,
    estimatedDeltaYuan: null
  };
  if (!price && !listKnownProvince(input.provinceId)) {
    return {
      ...base,
      action: "unknown",
      headline: "\u8FD8\u6CA1\u6709\u8BE5\u5730\u533A\u5DF2\u751F\u6548\u7684\u5347\u4EF7",
      detail: "\u8BF7\u9009\u62E9\u7701\u4EFD\u3002\u9875\u9762\u5C55\u793A\u7684\u662F\u5F53\u5730\u6700\u9AD8\u96F6\u552E\u9650\u4EF7\uFF0C\u52A0\u6CB9\u7AD9\u5B9E\u9645\u552E\u4EF7\u53EF\u80FD\u66F4\u4F4E\u3002"
    };
  }
  if (todayWindow) {
    const change = getNationalAdjustment(todayWindow.date);
    if (!todayWindow.verified || !change) {
      return {
        ...base,
        action: "wait-for-notice",
        headline: "\u4ECA\u5929\u662F\u8C03\u4EF7\u7A97\u53E3\uFF0C\u5148\u7B49\u53D1\u6539\u59D4\u516C\u544A",
        detail: `\u65B0\u4EF7\u683C\u5728\u4ECA\u5929 24 \u65F6\uFF08\u5317\u4EAC\u65F6\u95F4\uFF09\u624D\u751F\u6548\u3002\u516C\u544A\u516C\u5E03\u524D\u4E0D\u80FD\u5224\u65AD\u8BE5\u63D0\u524D\u52A0\u8FD8\u662F\u7B49\u4E00\u7B49\u3002${priceText(grade, currentYuanPerLiter)}`
      };
    }
    if (change.direction === "flat") {
      return {
        ...base,
        action: "price-stable",
        headline: "\u4ECA\u5929\u516C\u544A\u4E0D\u4F5C\u8C03\u6574\uFF0C\u65E9\u665A\u52A0\u6CB9\u4EF7\u683C\u4E00\u6837",
        detail: `\u4ECA\u665A 24 \u65F6\u540E\u9650\u4EF7\u4E0D\u53D8\u3002${priceText(grade, currentYuanPerLiter)}\u6309\u9700\u8981\u52A0\u6CB9\u5373\u53EF\u3002`
      };
    }
    if (change.direction === "up") {
      return {
        ...base,
        action: "fill-before-increase",
        headline: "\u4ECA\u665A 24 \u65F6\u8D77\u6CB9\u4EF7\u4E0A\u8C03\uFF0C\u73B0\u5728\u52A0\u66F4\u5212\u7B97",
        detail: `${change.summary}\u3002${grade}\u53F7\u8BF7\u5728\u4ECA\u5929 24 \u65F6\u524D\u52A0\u5B8C\uFF1B\u8FC7\u4E86\u96F6\u70B9\u5C31\u6309\u65B0\u4EF7\u683C\u7ED3\u7B97\u3002${priceText(grade, currentYuanPerLiter)}`
      };
    }
    return {
      ...base,
      action: "wait-for-decrease",
      headline: "\u4ECA\u665A 24 \u65F6\u8D77\u6CB9\u4EF7\u4E0B\u8C03\uFF0C\u8FC7\u4E86\u96F6\u70B9\u518D\u52A0\u66F4\u5212\u7B97",
      detail: `${change.summary}\u3002\u73B0\u5728\u4ECD\u662F\u65E7\u4EF7\u683C\uFF0C\u5EFA\u8BAE\u7B49\u5230 ${addDays(date, 1)} \u96F6\u70B9\u540E\u518D\u52A0\u3002${priceText(grade, currentYuanPerLiter)}`
    };
  }
  const nextDate = upcoming?.date ?? null;
  const last = previous ? getNationalAdjustment(previous.date) : null;
  const lastText = last ? last.direction === "flat" ? "\u4E0A\u4E00\u8F6E\u516C\u544A\u4E0D\u4F5C\u8C03\u6574\u3002" : `\u4E0A\u4E00\u8F6E${last.summary}\uFF0C\u5DF2\u4E8E ${addDays(previous.date, 1)} \u96F6\u70B9\u751F\u6548\u3002` : "";
  if (!nextDate) {
    return {
      ...base,
      action: "price-stable",
      headline: "\u5F53\u524D\u6CA1\u6709\u5DF2\u6536\u5F55\u7684\u540E\u7EED\u8C03\u4EF7\u7A97\u53E3",
      detail: `${lastText}\u5F53\u524D${grade}\u53F7\u6700\u9AD8\u96F6\u552E\u9650\u4EF7 ${currentYuanPerLiter} \u5143/\u5347\u3002`
    };
  }
  return {
    ...base,
    action: upcoming?.verified ? "price-stable" : "wait-for-notice",
    headline: `\u4E0B\u6B21\u8C03\u4EF7\u7A97\u53E3\u662F ${nextDate}\uFF0C\u5728\u90A3\u4E4B\u524D\u4EF7\u683C\u4E0D\u53D8`,
    detail: `${lastText}\u4E0B\u6B21\u7A97\u53E3 ${nextDate} 24 \u65F6\u524D\uFF0C${grade}\u53F7\u6700\u9AD8\u96F6\u552E\u9650\u4EF7\u7EF4\u6301 ${currentYuanPerLiter} \u5143/\u5347\u3002\u7A97\u53E3\u7ED3\u679C\u672A\u516C\u5E03\u524D\uFF0C\u4E0D\u80FD\u63D0\u524D\u65AD\u5B9A\u8BE5\u4E0D\u8BE5\u62A2\u5728\u8C03\u4EF7\u524D\u52A0\u6CB9\u3002\u6CB9\u7BB1\u591F\u7528\u7684\u8BDD\uFF0C\u7B49 ${nextDate} \u516C\u544A\u51FA\u6765\u518D\u51B3\u5B9A\u3002`
  };
}

// src/notice-parse.ts
function signed(direction, gasoline, diesel, regulated) {
  const sign = direction === "up" ? 1 : -1;
  const verb = direction === "up" ? "\u4E0A\u8C03" : "\u4E0B\u8C03";
  return {
    direction,
    gasolineYuanPerTon: sign * gasoline,
    dieselYuanPerTon: sign * diesel,
    regulated,
    summary: regulated ? `\u8C03\u63A7\u540E\u6C7D\u6CB9\u6BCF\u5428${verb}${gasoline}\u5143\u3001\u67F4\u6CB9\u6BCF\u5428${verb}${diesel}\u5143` : `\u6C7D\u6CB9\u6BCF\u5428${verb}${gasoline}\u5143\u3001\u67F4\u6CB9\u6BCF\u5428${verb}${diesel}\u5143`
  };
}
function pair(direction, a, b, regulated) {
  const gasoline = Number(a);
  const diesel = b === void 0 ? gasoline : Number(b);
  return signed(direction, gasoline, diesel, regulated);
}
function parseNationalAdjustment(text) {
  const t = text.replace(/<[^>]+>/g, "").replace(/\s+/g, "");
  if (!t) return null;
  if (t.includes("\u4E0D\u4F5C\u8C03\u6574")) {
    return {
      direction: "flat",
      gasolineYuanPerTon: 0,
      dieselYuanPerTon: 0,
      regulated: false,
      summary: "\u4E0D\u4F5C\u8C03\u6574"
    };
  }
  const actualUp = /实际上调(\d+)元、(\d+)元/.exec(t);
  if (actualUp) return pair("up", actualUp[1], actualUp[2], true);
  const actualDown = /实际下调(\d+)元、(\d+)元/.exec(t);
  if (actualDown) return pair("down", actualDown[1], actualDown[2], true);
  const patterns = [
    [/每吨分别上调(\d+)元、(\d+)元/, "up"],
    [/每吨分别下调(\d+)元、(\d+)元/, "down"],
    [/每吨分别上涨(\d+)元和(\d+)元/, "up"],
    [/每吨分别降低(\d+)元和(\d+)元/, "down"],
    [/每吨均上涨(\d+)元/, "up"],
    [/每吨均降低(\d+)元/, "down"],
    [/每吨均上调(\d+)元/, "up"],
    [/每吨均下调(\d+)元/, "down"]
  ];
  for (const [re, direction] of patterns) {
    const m = re.exec(t);
    if (m) return pair(direction, m[1], m[2], false);
  }
  return null;
}

// src/index.ts
var calendar = calendar_default;
var windows2 = calendar.windows;
var byDate = new Map(windows2.map((w) => [w.date, w]));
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
function nextAdjustmentWindow2(date) {
  const iso = normalizeDate(date);
  for (const w of windows2) {
    if (w.date >= iso) return clone(w);
  }
  return null;
}
function previousAdjustmentWindow2(date) {
  const iso = normalizeDate(date);
  for (let i = windows2.length - 1; i >= 0; i -= 1) {
    const w = windows2[i];
    if (w.date < iso) return clone(w);
  }
  return null;
}
function getWindowDetail2(date) {
  const w = byDate.get(normalizeDate(date));
  return w ? clone(w) : null;
}
function listAdjustmentWindows(year) {
  return windows2.filter((w) => year === void 0 || w.year === year).map(clone);
}
function getCalendar() {
  return JSON.parse(JSON.stringify(calendar));
}
var src_default = {
  isAdjustmentWindow,
  nextAdjustmentWindow: nextAdjustmentWindow2,
  previousAdjustmentWindow: previousAdjustmentWindow2,
  getWindowDetail: getWindowDetail2,
  listAdjustmentWindows,
  getCalendar
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  adviseRefuel,
  getCalendar,
  getNationalAdjustment,
  getRetailPrice,
  getRetailTable,
  getWindowDetail,
  isAdjustmentWindow,
  listAdjustmentWindows,
  listNationalAdjustments,
  listProvinces,
  nextAdjustmentWindow,
  parseNationalAdjustment,
  previousAdjustmentWindow,
  yuanFromCents
});
