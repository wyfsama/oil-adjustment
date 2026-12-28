const provinceEl = document.getElementById("province");
const gradeEl = document.getElementById("grade");
const litersEl = document.getElementById("liters");

function shanghaiNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    stamp: `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}`,
  };
}

function addDays(iso, days) {
  const ms = Date.parse(`${iso}T00:00:00Z`) + days * 86400000;
  return new Date(ms).toISOString().slice(0, 10);
}

function yuan(cents) {
  return (cents / 100).toFixed(2);
}

function advise(data, provinceId, grade, at = new Date()) {
  const now = shanghaiNow(at);
  const province = data.retail.provinces.find((p) => p.id === provinceId);
  const price = province && Date.parse(at.toISOString()) >= Date.parse(data.retail.effectiveAt)
    ? yuan(province.centsPerLiter[grade])
    : null;
  const windows = data.calendar.windows;
  const changes = new Map(data.changes.map((c) => [c.window, c]));
  const today = windows.find((w) => w.date === now.date) || null;
  const upcoming = windows.find((w) => w.date >= now.date) || null;
  const previous = [...windows].reverse().find((w) => w.date < now.date) || null;

  if (!province) {
    return {
      action: "unknown",
      title: "请选择省份",
      detail: "选好地点后，这里会显示当地最高零售限价和加油建议。",
      price: null,
      province,
      now,
      upcoming,
      previous,
    };
  }

  if (today) {
    const change = changes.get(today.date);
    if (!today.verified || !change) {
      return result("wait-for-notice", "今天是调价窗口，先等发改委公告",
        `新价格今天 24 时才生效。公告出来前，不能判断该提前加还是等一等。${price ? `当前最高零售限价 ${price} 元/升。` : ""}`);
    }
    if (change.direction === "flat") {
      return result("price-stable", "今天公告不作调整，早晚加油价格一样",
        `今晚 24 时后限价不变。当前 ${grade} 号最高零售限价 ${price} 元/升，按需要加油即可。`);
    }
    if (change.direction === "up") {
      return result("fill-before-increase", "今晚 24 时起油价上调，现在加更划算",
        `${change.summary}。请在今天 24 时前加完；过了零点就按新价格结算。`);
    }
    return result("wait-for-decrease", "今晚 24 时起油价下调，过了零点再加更划算",
      `${change.summary}。现在仍是旧价格，建议等到 ${addDays(today.date, 1)} 零点后再加。`);
  }

  const last = previous ? changes.get(previous.date) : null;
  const lastText = !last ? "" : last.direction === "flat"
    ? "上一轮公告不作调整。"
    : `上一轮${last.summary}，已于 ${addDays(previous.date, 1)} 零点生效。`;
  const nextDate = upcoming?.date;
  if (!nextDate) {
    return result("price-stable", "当前没有已收录的后续调价窗口",
      `${lastText}当前 ${grade} 号最高零售限价 ${price} 元/升。`);
  }
  return result("wait-for-notice", `下次调价窗口是 ${nextDate}，在那之前价格不变`,
    `${lastText}下次窗口 ${nextDate} 24 时前，${grade} 号最高零售限价维持 ${price} 元/升。窗口结果没公布前，不能提前断定该不该抢着加油。油箱够用的话，等 ${nextDate} 公告出来再决定。`);

  function result(action, title, detail) {
    return { action, title, detail, price, province, now, upcoming, previous };
  }
}

function render(data) {
  const provinceId = provinceEl.value;
  const grade = gradeEl.value;
  const liters = Number(litersEl.value) || 50;
  const view = advise(data, provinceId, grade);
  localStorage.setItem("oil-province", provinceId);
  localStorage.setItem("oil-grade", grade);

  const priceCard = document.getElementById("price-card");
  const adviceCard = document.getElementById("advice-card");
  priceCard.hidden = false;
  adviceCard.hidden = false;
  document.getElementById("price-value").textContent = view.price ?? "--";
  document.getElementById("price-label").textContent = view.province
    ? `${view.province.name} · ${grade === "0" ? "0 号柴油" : grade + " 号汽油"}`
    : "当前最高零售限价";
  const zone = view.province?.zoneNote ? ` ${view.province.zoneNote}。` : "";
  document.getElementById("price-sub").textContent = !view.province
    ? "请先选择省份，再查看当地最高零售限价。"
    : view.price
      ? `自 ${data.retail.asOfWindow} 24 时起执行。加 ${liters} 升大约 ${(Number(view.price) * liters).toFixed(2)} 元。${zone}加油站实际售价可能低于限价。`
      : "当前价表尚未覆盖所选时间。";
  adviceCard.dataset.action = view.action;
  document.getElementById("advice-title").textContent = view.title;
  document.getElementById("advice-detail").textContent = view.detail;

  const last = view.previous;
  const lastChange = last ? data.changes.find((c) => c.window === last.date) : null;
  document.getElementById("timeline").innerHTML = [
    last ? `<li>上一窗口 ${last.date}：${lastChange ? lastChange.summary : last.outcome}</li>` : "",
    `<li>现在 ${view.now.stamp}（北京时间）</li>`,
    view.upcoming ? `<li>下一窗口 ${view.upcoming.date}，24 时生效</li>` : "<li>没有后续窗口</li>",
  ].join("");

  const download = document.getElementById("download-ics");
  const subscribe = document.getElementById("province-ics-url");
  if (provinceId && view.province) {
    const file = `./ics/${provinceId}.ics`;
    const url = `https://raw.githubusercontent.com/wyfsama/oil-adjustment/main/data/ics/${provinceId}.ics`;
    download.href = file;
    download.download = `${provinceId}.ics`;
    download.textContent = `下载${view.province.name}日历`;
    subscribe.innerHTML = `${view.province.name}订阅地址：<a href="${url}">${url}</a>`;
  } else {
    download.href = "./adjustments.ics";
    download.download = "adjustments.ics";
    download.textContent = "下载日历文件";
    subscribe.textContent = "选好省份后，这里显示该省的订阅地址。";
  }
}

async function main() {
  const data = await fetch("./data.json").then((r) => r.json());
  provinceEl.innerHTML = `<option value="">请选择</option>` + data.retail.provinces
    .map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
  provinceEl.value = localStorage.getItem("oil-province") || "";
  gradeEl.value = localStorage.getItem("oil-grade") || "92";
  document.getElementById("price-table").innerHTML = data.retail.provinces.map((p) =>
    `<tr><td>${p.name}</td><td>${yuan(p.centsPerLiter["92"])}</td><td>${yuan(p.centsPerLiter["95"])}</td><td>${yuan(p.centsPerLiter["0"])}</td></tr>`
  ).join("");
  document.getElementById("source-note").textContent = data.retail.note;
  const rerender = () => render(data);
  provinceEl.addEventListener("change", rerender);
  gradeEl.addEventListener("change", rerender);
  litersEl.addEventListener("input", rerender);
  rerender();
}

main().catch((err) => {
  document.querySelector("main").insertAdjacentHTML("beforeend", `<p>页面数据加载失败：${err.message}</p>`);
});
