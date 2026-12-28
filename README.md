# chinese-oil-adjustment

查询中国成品油调价窗口和最近一轮各地最高零售限价：某天是不是调价窗口、公告是上调、下调还是不作调整，以及现在加油是否划算。同时提供 `calendar.json`、可导入的 `adjustments.ics` 和 `web/` 查询页。

> 窗口日只表示这一天是调价窗口，**不表示当天一定涨价或降价**。是否调整、调多少，以国家发改委公告为准。升价目前收录最近一轮已生效的各地最高零售限价，不是加油站成交价。

## 安装

尚未发布到 npm。可以从 GitHub 安装：

```bash
npm install github:wyfsama/oil-adjustment
```

或者克隆后在本地构建：

```bash
git clone https://github.com/wyfsama/oil-adjustment.git
cd oil-adjustment
npm install
npm run build
```

支持 ESM、CommonJS 和 TypeScript 类型声明：

```js
import { isAdjustmentWindow } from "chinese-oil-adjustment";      // ESM
const { isAdjustmentWindow } = require("chinese-oil-adjustment"); // CommonJS
```

日期参数可以是 `"YYYY-MM-DD"` 字符串（按北京时间理解），也可以是 `Date` 对象（会换算成北京时间的日期）。

## 三个主要函数

### `isAdjustmentWindow(date)`：某天是不是调价窗口

```js
import { isAdjustmentWindow } from "chinese-oil-adjustment";

isAdjustmentWindow("2026-01-06"); // true
isAdjustmentWindow("2026-01-07"); // false
```

### `nextAdjustmentWindow(date)`：下一个窗口是哪天

返回**当天或之后**最近的一个调价窗口；当天本身是窗口时返回当天。超出数据覆盖范围时返回 `null`。

```js
import { nextAdjustmentWindow } from "chinese-oil-adjustment";

nextAdjustmentWindow("2025-12-23");
// {
//   date: "2026-01-06",
//   year: 2026,
//   round: 1,
//   effectiveAt: "2026-01-07T00:00:00+08:00",
//   outcome: "unchanged",
//   verified: true,
//   notice: {
//     title: "2026年1月6日国内成品油价格按机制不作调整",
//     url: "https://www.ndrc.gov.cn/xwdt/xwfb/202601/t20260106_1403050.html"
//   }
// }
```

### `getWindowDetail(date)`：这个窗口的公告结果

如果这一天不是调价窗口，返回 `null`。

```js
import { getWindowDetail } from "chinese-oil-adjustment";

getWindowDetail("2026-01-06")?.outcome; // "unchanged"  公告确认不作调整
getWindowDetail("2026-01-20")?.outcome; // "adjusted"   公告确认调整
getWindowDetail("2026-12-10")?.outcome; // "unchanged"  公告确认不作调整
getWindowDetail("2027-01-08")?.outcome; // "unverified" 尚未用发改委公告核对
getWindowDetail("2026-01-07");          // null         不是调价窗口
```

`outcome` 取值：

| 值 | 含义 |
| --- | --- |
| `"adjusted"` | 国家发改委公告确认调整（包括“临时调控”“适当调整”等表述）。不区分上调还是下调 |
| `"unchanged"` | 国家发改委公告确认不作调整 |
| `"unverified"` | 窗口是按规则推算出来的，但还没有找到对应的发改委公告，`notice` 为 `null` |

`effectiveAt` 是窗口日 24 时，也就是次日 00:00（北京时间）。《石油价格管理办法》第六条：调价生效时间为调价发布日 24 时。

其他导出：`previousAdjustmentWindow(date)`（当天之前最近的窗口）、`listAdjustmentWindows(year?)`、`getCalendar()`（完整数据，含规则和来源）。

## 数据文件

| 文件 | 说明 |
| --- | --- |
| [`data/calendar.json`](data/calendar.json) | 全部窗口：日期、年内序号、`outcome`、`verified`、发改委公告标题和链接、规则说明、数据来源 |
| [`data/adjustments.ics`](data/adjustments.ics) | iCal 日历。窗口日写明上调、下调或不作调整，并提示 24 时前或零点后加油；调价生效另有零点提醒。最近一轮生效日程写明北京时间生效时刻、全国平均每升调价幅度，以及各地当前最高零售限价。下一轮公告公布前不预估调后价格。订阅地址：`https://raw.githubusercontent.com/wyfsama/oil-adjustment/main/data/adjustments.ics`。也可以下载该文件导入日历，或使用 `web/` 页面里的下载按钮。 |
| [`data/ics/{province}.ics`](data/ics) | 各省日历，例如江苏：`https://raw.githubusercontent.com/wyfsama/oil-adjustment/main/data/ics/jiangsu.ics`。备注和最近一轮标题只写该省当前最高零售限价。 |
| [`data/price-changes.json`](data/price-changes.json) | 已核对窗口的全国汽、柴油标准品调价幅度，从发改委公告正文解析 |
| [`data/retail-prices.json`](data/retail-prices.json) | 最近一轮已生效的 31 个省级地区 92/95 号汽油和 0 号柴油最高零售限价 |
| [`web/`](web/) | 油价与加油时机页面：选省份后显示当前限价、下次窗口和是否值得现在加油 |
| [`data/holidays/{year}.json`](data/holidays) | 推算窗口所用的国务院办公厅放假、调休安排 |
| [`data/notices.json`](data/notices.json) | 已在国家发改委网站找到的成品油价格公告，用来核对窗口 |

可以通过包子路径读取数据文件：

```js
import calendar from "chinese-oil-adjustment/calendar.json" with { type: "json" };
```

## 窗口怎么算出来的

1. 规则：《石油价格管理办法》第六条规定，汽、柴油价格根据国际市场原油价格变化**每 10 个工作日调整一次**。
2. 从上一窗口的**次日**开始数工作日，数满 10 个工作日的那一天就是下一个窗口。锚点是 2024-12-18 这个窗口（有发改委公告）。
3. 工作日按国务院办公厅每年发布的节假日安排判断：**周末调休上班算工作日，工作日放假不算工作日**。
4. 推算出的每个窗口，再到国家发改委“新闻发布”栏目找当天的成品油价格公告：
   - 找到且标题含“不作调整” → `unchanged`
   - 找到其他调价、调控公告 → `adjusted`
   - 没找到 → `unverified`，不填写公告链接

目前 2025 年 25 个窗口、2026 年 25 个窗口都能和发改委公告一一对上，没有规则推算之外的公告日期。2027 年全年的窗口是推算结果，尚未核对。

## 自动更新

```bash
npm run sync:ndrc -- --dry-run   # 只查看有没有新公告
npm run sync:ndrc               # 把新找到的公告写入 data/notices.json
npm run build:data              # 重新生成 calendar.json、adjustments.ics 和 web 数据
npm run sync:adjustments        # 解析公告正文中的上调/下调幅度
npm run serve:web               # 本地打开油价页面，默认 http://127.0.0.1:4173
```

`sync:ndrc` 只给已推算出的窗口补充公告，不会新增窗口。如果发改委公告日期不在推算窗口内（例如规则变化），会打印警告，需要人工核对。新一年的节假日安排发布后，把国务院办公厅通知整理成 `data/holidays/{year}.json`，即可推算该年的窗口。

## 数据来源

- 调价规则：[国家发展改革委关于印发《石油价格管理办法（试行）》的通知（发改价格〔2013〕624号）](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=19805)
- 节假日安排：
  - [国务院办公厅关于2025年部分节假日安排的通知（国办发明电〔2024〕12号）](https://www.gov.cn/zhengce/content/202411/content_6986382.htm)
  - [国务院办公厅关于2026年部分节假日安排的通知（国办发明电〔2025〕7号）](https://www.gov.cn/zhengce/content/202511/content_7047090.htm)
  - [国务院办公厅关于2027年部分节假日安排的通知（国办发明电〔2026〕10号）](https://www.gov.cn/zhengce/content/202611/content_7085101.htm)
- 调价公告：[国家发展改革委 新闻发布](https://www.ndrc.gov.cn/xwdt/xwfb/)，每个窗口的具体公告链接见 `data/calendar.json`

窗口日期由 10 个工作日规则和国务院节假日安排推算，再用国家发改委公告逐个核对。节假日日期按国务院办公厅通知整理，见 `data/holidays/`。最近一轮各地升价按发改委和省级价格通知整理，供查询和加油时机判断；加油站实际售价可能低于最高零售限价。

## 开发

```bash
npm test          # 单元测试
npm run typecheck
npm run build     # 生成数据文件、ESM/CJS 产物和类型声明
```

## License

MIT
