#!/usr/bin/env node
/*
 * easy-cook 渲染与交互回归（jsdom）
 * 用法：node scripts/check-render.js
 * 起一个本地静态服务器，用 jsdom 真实加载 index.html + data/*.js，跑一遍关键交互。
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const root = path.join(__dirname, "..");
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png",
  ".svg": "image/svg+xml", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".webmanifest": "application/manifest+json"
};

function startServer() {
  return new Promise(function (resolve) {
    const server = http.createServer(function (req, res) {
      let rel = decodeURIComponent(req.url.split("?")[0]);
      if (rel === "/") rel = "/index.html";
      const file = path.join(root, rel.replace(/^\/+/, ""));
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404, { "Content-Type": "text/plain" }); res.end("not found"); return;
      }
      res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, "127.0.0.1", function () { resolve(server); });
  });
}

const sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
let passed = 0;
const failures = [];
function ok(cond, name, extra) {
  if (cond) { passed++; return; }
  failures.push(name + (extra ? " -> " + extra : ""));
}

(async function () {
  const server = await startServer();
  const port = server.address().port;
  const vc = new VirtualConsole();
  const pageErrors = [];
  vc.on("jsdomError", function (e) {
    if (/Could not parse CSS|Not implemented/i.test(String(e && e.message))) return;
    pageErrors.push(String(e && e.message));
  });
  let dom;
  try {
    dom = await JSDOM.fromURL("http://127.0.0.1:" + port + "/index.html", {
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc
    });
  } catch (e) {
    console.error("页面加载失败:", e.message);
    server.close();
    process.exit(1);
  }
  const win = dom.window, doc = win.document;
  await new Promise(function (resolve) {
    if (doc.readyState === "complete") resolve();
    else win.addEventListener("load", resolve);
    setTimeout(resolve, 4000);
  });
  await sleep(120);

  function $(sel) { return doc.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(doc.querySelectorAll(sel)); }
  function click(el) { el.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true })); }
  function countText() { return ($("#count") || {}).textContent || ""; }
  function shownIds() { return $$("#grid .card").map(function (c) { return c.dataset.id; }); }
  function search(v) {
    const el = $("#search");
    el.value = v;
    el.dispatchEvent(new win.Event("input", { bubbles: true }));
  }

  // 0. 加载与插画
  const R = win.RECIPES || [];
  ok(R.length === 112, "菜谱总数 112", R.length);
  ok(!!win.ART && Object.keys(win.ART).length === R.length, "art.js 已加载且与菜谱数一致");
  ok(shownIds().length === 24, "首屏渲染 24 张卡片", shownIds().length);
  ok($$("#grid .art svg").length === 24, "首屏 24 张卡片的插画已注入", $$("#grid .art svg").length);
  ok(countText().indexOf("共 112 道") !== -1, "计数文案显示共 112 道", countText());

  // 1. 口径：无重复 id；所有按钮有可访问名
  const ids = $$("[id]").map(function (e) { return e.id; });
  ok(new Set(ids).size === ids.length, "页面 id 不重复");
  const nameless = $$("button").filter(function (b) { return !(b.textContent || "").trim() && !b.getAttribute("aria-label"); });
  ok(nameless.length === 0, "所有按钮都有可访问名", nameless.length);
  ok(!!$('label[for="search"]'), "搜索框有关联 label");
  ok(!!$('input#search[type="search"]'), "搜索框存在");

  // 2. 搜索别名
  search("西红柿");
  await sleep(220);
  let ids2 = shownIds();
  ok(ids2.indexOf("tomato-egg") !== -1 && ids2.indexOf("tomato-egg-noodles") !== -1, "搜「西红柿」能命中番茄炒蛋与西红柿鸡蛋面", ids2.slice(0, 5).join(","));
  ok(countText().indexOf("筛出 9 道") !== -1, "搜「西红柿」= 9 道（别名合并番茄）", countText());
  search("牛肉");
  await sleep(220);
  ok(shownIds().indexOf("black-pepper-beef") !== -1 && shownIds().indexOf("tomato-beef-pot") !== -1, "搜「牛肉」命中黑椒牛柳与番茄肥牛锅", shownIds().join(","));
  search("辣");
  await sleep(220);
  ok(countText().indexOf("筛出 10 道") !== -1, "搜「辣」= 10 道辣味菜", countText());
  search("");
  await sleep(220);

  // 3. 筛选：辣、不辣、纯素、低卡、难度
  click($('#filters [data-spicy="1"]'));
  ok(countText().indexOf("筛出 10 道") !== -1, "口味「辣」= 10 道", countText());
  click($('#filters [data-spicy="0"]'));
  ok(countText().indexOf("筛出 102 道") !== -1, "口味「不辣」= 102 道", countText());
  click($('#filters [data-spicy=""]'));
  click($('#filters [data-diet="vegan"]'));
  ok(countText().indexOf("筛出 45 道") !== -1, "纯素 = 45 道", countText());
  click($('#filters [data-diet="vegan"]'));
  click($('#filters [data-diet="lowcal"]'));
  ok(countText().indexOf("筛出 95 道") !== -1, "低卡筛选（≤450 kcal）= 95 道", countText());
  click($('#filters [data-diet="lowcal"]'));
  click($('#quick [data-quick="first"]'));
  ok(countText().indexOf("筛出 58 道") !== -1, "快捷「第一次做饭」= 58 道", countText());
  click($('#quick [data-quick="first"]'));
  ok(countText().indexOf("共 112 道") !== -1, "再点一次快捷取消筛选", countText());
  click($('#quick [data-quick="ten"]'));
  ok(countText().indexOf("筛出 98 道") !== -1, "快捷「今晚 10 分钟」= 98 道", countText());
  ok($("#sort-btn").textContent.indexOf("动手") !== -1, "今晚 10 分钟自动按动手时间排序", $("#sort-btn").textContent);
  click($('#quick [data-quick="ten"]'));

  // 4. 冰箱反查 + 差 1 样
  click($$("#pantry .chip").filter(function (c) { return c.dataset.pantry === "鸡蛋"; })[0]);
  click($$("#pantry .chip").filter(function (c) { return c.dataset.pantry === "番茄"; })[0]);
  ok(countText().indexOf("筛出 3 道") !== -1, "冰箱反查（鸡蛋+番茄）= 3 道", countText());
  ok(!$("#near-wrap").hidden && $$("#near-wrap .card").length > 0, "差 1 样也能做有结果", $$("#near-wrap .card").length);
  ok($("#near-wrap").textContent.indexOf("差 1 样") !== -1, "差 1 样标题存在");
  // 输入任意食材
  const pi = $("#pantry-input");
  pi.value = "豆腐"; pi.dispatchEvent(new win.Event("change", { bubbles: true }));
  ok($$("#pantry .chip.active").some(function (c) { return c.dataset.pantry === "豆腐"; }), "输入「豆腐」可加入冰箱食材");
  click($("#clear"));
  ok(countText().indexOf("共 112 道") !== -1, "清除筛选恢复全部", countText());

  // 5. 详情 + 开火模式（用麻婆豆腐，步骤含 3 分钟）
  search("麻婆豆腐");
  await sleep(220);
  click($("#grid .card-open"));
  ok(!$("#modal").hidden, "点击卡片打开详情");
  ok($("#detail-title").textContent === "麻婆豆腐", "详情标题正确", $("#detail-title").textContent);
  ok($(".badges").textContent.indexOf("kcal") !== -1 && $(".badges").textContent.indexOf("¥") !== -1, "详情展示热量与成本徽章", $(".badges").textContent);
  ok($$(".notice").length >= 2, "详情展示设备/安全提示", $$(".notice").length);
  ok(!!$("#menu-toggle") && !!$("#share-btn") && !!$("#cook-open"), "详情含开火/菜单/分享入口");
  click($("#cook-open"));
  ok(!$("#cook").hidden && $("#modal").hidden, "开火模式打开并隐藏详情");
  ok($("#cook-title").textContent === "麻婆豆腐", "开火模式标题");
  ok($("#cook-step").textContent === R.filter(function (r) { return r.id === "mapo-tofu"; })[0].steps[0], "开火模式显示第 1 步");
  click($("#cook-next"));
  ok($("#cook-progress").textContent.indexOf("2 / 4") !== -1, "下一步切到第 2 步", $("#cook-progress").textContent);
  click($('#cook-dots [data-cook-jump="2"]'));
  ok($$("#cook-timers .timer-btn").length === 1, "第 3 步解析出 1 个计时器（3 分钟）", $$("#cook-timers .timer-btn").length);
  click($("#cook-timers .timer-btn"));
  ok(!$("#timer-display").hidden && $("#timer-num").textContent === "03:00", "计时器从 03:00 开始", $("#timer-num").textContent);
  click($("#timer-cancel"));
  ok($("#timer-display").hidden, "取消计时隐藏显示器");
  click($("#cook-close"));
  ok($("#cook").hidden && !$("#modal").hidden, "退出开火模式回到详情");

  // 6. 加入本周菜单 → 面板 → 自动配 3 道 → 采购清单
  click($("#menu-toggle"));
  ok($("#menu-btn").textContent.indexOf("1") !== -1, "加入菜单后计数 +1", $("#menu-btn").textContent);
  ok(JSON.parse(win.localStorage.getItem("easycook-menu") || "[]").indexOf("mapo-tofu") !== -1, "菜单写入 localStorage");
  ok(win.location.search.indexOf("menu=mapo-tofu") !== -1, "菜单写入 URL 便于分享", win.location.search);
  click($("#close"));
  await sleep(60);
  click($("#menu-btn"));
  ok(!$("#panel").hidden && $("#panel").textContent.indexOf("本周菜单") !== -1, "打开本周菜单面板");
  click($('#panel [data-menu-auto]'));
  await sleep(60);
  ok($$("#panel .menu-item").length === 3, "帮我配 3 道生成 3 道菜", $$("#panel .menu-item").length);
  click($('#panel [data-menu-list]'));
  ok($$("#panel .shop-group").length >= 3, "采购清单分组生成", $$("#panel .shop-group").length);
  ok($("#panel").textContent.indexOf("调味料") !== -1, "采购清单含调味料分组");
  ok(!!$('#panel [data-menu-copy]'), "采购清单可复制文字");
  click($("#panel-close"));
  ok($("#panel").hidden, "关闭面板");

  // 7. 收藏
  const favId = shownIds()[0] || $$("#grid .card")[0].dataset.id;
  click($('#grid .fav'));
  ok($$("#grid .fav.on").length >= 1, "卡片收藏按钮生效");
  click($('#filters [data-fav="1"]'));
  ok(countText().indexOf("筛出 1 道") !== -1, "收藏筛选 = 1 道", countText());
  click($("#clear"));

  // 8. 详情：反馈 + 分享卡（jsdom 无 canvas 2d，只验证不报错）
  search("麻婆豆腐");
  await sleep(220);
  click($("#grid .card-open"));
  click($('#modal-body [data-fb="good"]'));
  ok(!!$(".fb-note") && $(".fb-note").textContent.indexOf("好吃") !== -1, "反馈后显示已记录与 GitHub 链接");
  ok(JSON.parse(win.localStorage.getItem("easycook-feedback") || "{}")["mapo-tofu"] === "good", "反馈写入 localStorage");
  let shareErr = null;
  try { click($("#share-btn")); } catch (e) { shareErr = e; }
  ok(!shareErr && !$("#panel").hidden && $("#panel").textContent.indexOf("分享卡") !== -1, "分享卡面板打开不报错", shareErr && shareErr.message);
  click($("#panel-close"));
  click($("#close"));

  // 9. 新手小抄
  ok($("#help").textContent.indexOf("1 勺") !== -1 && $("#help").textContent.indexOf("收汁") !== -1 && $("#help").textContent.indexOf("微波炉") !== -1, "新手小抄含换算/术语/设备安全");
  ok($("#help").textContent.indexOf("禁放金属") !== -1, "新手小抄含微波安全提示");

  // 10. 页面无运行时错误
  ok(pageErrors.length === 0, "页面无运行时 jsdom 错误", pageErrors.slice(0, 3).join(" | "));

  dom.window.close();
  server.close();
  if (failures.length) {
    console.error("渲染/交互回归失败 " + failures.length + " 项（通过 " + passed + " 项）：");
    failures.forEach(function (f) { console.error(" - " + f); });
    process.exit(1);
  }
  console.log("渲染/交互回归通过：" + passed + " 项断言（首屏、搜索别名、筛选、冰箱反查、详情、开火模式与计时器、周菜单与采购清单、收藏、反馈、小抄）");
})().catch(function (e) {
  console.error("回归脚本异常:", e);
  process.exit(1);
});
