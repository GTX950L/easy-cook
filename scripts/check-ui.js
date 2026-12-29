#!/usr/bin/env node
/*
 * easy-cook UI 静态检查 + 口径对账
 * 用法：node scripts/check-ui.js
 * 检查：关键结构 / 无障碍属性 / 交互嵌套 / 关键配色对比度（WCAG AA）/
 *       README、页面 meta、版本号与实现是否对得上
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || "";
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const win = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "recipes.js"), "utf8"), { window: win });
const R = win.RECIPES;
const N = R.length;

const errors = [];
function need(cond, msg) { if (!cond) errors.push(msg); }

[
  'id="grid"', 'id="modal"', 'id="empty"', 'id="count"', 'id="random"', 'id="search"', 'id="more"',
  'id="sort-btn"', 'id="clear"', 'id="filters"', 'id="quick"', 'id="pantry"', 'id="pantry-input"',
  'id="near-wrap"', 'id="menu-btn"', 'id="panel"', 'id="panel-close"', 'id="cook"', 'id="cook-close"',
  'id="cook-step"', 'id="cook-timers"', 'id="timer-display"', 'id="cook-next"', 'id="cook-prev"',
  'id="help"', 'src="data/recipes.js"', 'defer src="data/art.js"'
].forEach(function (s) {
  need(html.indexOf(s) !== -1, "index.html 缺少 " + s);
});

need(html.indexOf('role="dialog"') !== -1, "缺少 role=dialog");
need(html.indexOf('aria-modal="true"') !== -1, "缺少 aria-modal");
need(html.indexOf("aria-labelledby") !== -1, "缺少 aria-labelledby");
need(html.indexOf("aria-pressed") !== -1, "缺少 aria-pressed");
need(html.indexOf("<noscript>") !== -1, "缺少 noscript 兜底");
need(html.indexOf('rel="manifest"') !== -1, "缺少 manifest");
need(html.indexOf("apple-touch-icon.png") !== -1, "缺少 apple-touch-icon.png");
need(html.indexOf('rel="icon"') !== -1, "缺少 favicon");
need(/<label[^>]*for="search"/.test(html), "搜索框缺少 label[for=search]");
need(html.indexOf("<datalist") !== -1, "冰箱反查缺少 datalist 自由输入");
need(html.indexOf("serviceWorker.register") !== -1, "index.html 未注册 serviceWorker");
need(!/<article[^>]*role="button"/.test(html), "article 仍在使用 role=button（会与内部收藏按钮嵌套）");
need(!/\son(click|keydown|input|change)=/i.test(html), "index.html 仍存在内联事件处理器");

// 对比度
function lum(hex) {
  var r = parseInt(hex.slice(1, 3), 16) / 255;
  var g = parseInt(hex.slice(3, 5), 16) / 255;
  var b = parseInt(hex.slice(5, 7), 16) / 255;
  function f(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function cr(a, b) {
  var la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function cssColor(name) {
  var m = css.match(new RegExp(name + "\\s*:\\s*(#[0-9A-Fa-f]{6})"));
  return m ? m[1] : null;
}
var tomato = cssColor("--tomato");
var card = cssColor("--card");
var paper = cssColor("--paper");
var soft = cssColor("--ink-soft");

need(!!tomato, "CSS 缺少 --tomato");
need(!!card, "CSS 缺少 --card");
need(!!paper, "CSS 缺少 --paper");
need(!!soft, "CSS 缺少 --ink-soft");

if (tomato && card) {
  need(cr("#FFFDF8", tomato) >= 4.5, "白字 on --tomato 对比度 " + cr("#FFFDF8", tomato).toFixed(2) + " < 4.5");
  need(cr(tomato, card) >= 4.5, "--tomato 文字 on 卡片 对比度 " + cr(tomato, card).toFixed(2) + " < 4.5");
}
if (soft && card) {
  need(cr(soft, card) >= 4.5, "--ink-soft on 卡片 对比度 " + cr(soft, card).toFixed(2) + " < 4.5");
}
if (soft && paper) {
  need(cr(soft, paper) >= 4.5, "--ink-soft on 纸底 对比度 " + cr(soft, paper).toFixed(2) + " < 4.5");
}

var favMatch = css.match(/\.fav\{[^}]*color:(#[0-9A-Fa-f]{6})/);
need(!!favMatch, ".fav 未找到颜色");
if (favMatch && card) {
  need(cr(favMatch[1], card) >= 3, "收藏星未选颜色 " + favMatch[1] + " 对比度 " + cr(favMatch[1], card).toFixed(2) + " < 3");
}
need(/#search::placeholder\{color:var\(--ink-soft\)\}/.test(css), "placeholder 未使用 --ink-soft");

// ---------- 口径对账 ----------
// 1. 菜谱总数：README 标题、页面 meta、README 各厨具计数
need(readme.indexOf("## 现有菜谱（" + N + " 道）") !== -1, "README 的「现有菜谱（N 道）」与数据不一致（应为 " + N + " 道）");
need(html.indexOf(N + " 道手绘风极简菜谱") !== -1, "index.html meta description 的菜谱总数与数据不一致（应为 " + N + " 道）");
var toolCounts = {};
R.forEach(function (r) { toolCounts[r.tool] = (toolCounts[r.tool] || 0) + 1; });
var tableRows = readme.split(/\r?\n/).filter(function (l) { return /^\| [^|]+（\d+） \|/.test(l); });
need(tableRows.length === 7, "README 菜谱表应有 7 行厨具，实际 " + tableRows.length);
var sum = 0;
tableRows.forEach(function (l) {
  var m = l.match(/^\| ([^（|]+)（(\d+)） \|/);
  if (!m) return;
  var tool = m[1].trim(), n = Number(m[2]);
  sum += n;
  need(toolCounts[tool] === n, "README 厨具计数不一致：" + tool + " 写 " + n + "，数据是 " + (toolCounts[tool] || 0));
});
need(sum === N, "README 厨具计数之和 " + sum + " ≠ 菜谱总数 " + N);

// 2. 每页数量
var pageMatch = html.match(/var PAGE = (\d+);/);
var readmePage = readme.match(/每页 (\d+) 道/);
need(!!pageMatch && !!readmePage && pageMatch[1] === readmePage[1], "README「每页 N 道」与 index.html 的 PAGE 不一致");

// 3. 版本号：package.json == sw.js CACHE 版本 == CHANGELOG 最新段
var swVer = (sw.match(/const VERSION = "([^"]+)"/) || [])[1];
need(swVer === pkg.version, "sw.js 缓存版本 " + swVer + " 与 package.json 版本 " + pkg.version + " 不一致");
var changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
var firstCl = (changelog.match(/## \[([^\]]+)\]/) || [])[1];
need(firstCl === pkg.version, "CHANGELOG 最新版本 " + firstCl + " 与 package.json " + pkg.version + " 不一致");

// 4. README 提到的校验脚本都要存在，关键脚本要写进 README
["scripts/check-recipes.js", "scripts/check-ui.js", "scripts/check-render.js", "scripts/gen-static.js"].forEach(function (f) {
  need(fs.existsSync(path.join(root, f)), "缺少脚本 " + f);
  need(readme.indexOf(f) !== -1, "README 未提到 " + f);
});

// 5. 站内文件都在
["favicon.svg", "apple-touch-icon.png", "manifest.webmanifest", "og.png", "404.html", "sw.js", "robots.txt", "sitemap.xml"].forEach(function (f) {
  need(fs.existsSync(path.join(root, f)), "缺少文件 " + f);
});

if (errors.length) {
  console.error("UI / 口径检查发现 " + errors.length + " 个问题：");
  errors.forEach(function (e) { console.error(" - " + e); });
  process.exit(1);
}
console.log("UI 静态检查与口径对账通过（结构 / 无障碍 / 对比度 / 数量与版本一致）");
