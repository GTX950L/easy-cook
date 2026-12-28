#!/usr/bin/env node
/*
 * easy-cook UI 静态检查
 * 用法：node scripts/check-ui.js
 * 检查：关键结构、无障碍属性、交互嵌套、关键配色对比度（WCAG AA）
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || "";

const errors = [];

function need(cond, msg) {
  if (!cond) errors.push(msg);
}

["id=\"grid\"", "id=\"modal\"", "id=\"empty\"", "id=\"count\"", "id=\"random\"", "id=\"search\"", "id=\"more\"", "id=\"sort-btn\"", "id=\"clear\"", "src=\"data/recipes.js\""]
  .forEach(function (s) {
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

// 交互嵌套：role=button 的卡片会与内部收藏按钮嵌套
need(!/<article[^>]*role="button"/.test(html), "article 仍在使用 role=button（会与内部收藏按钮嵌套）");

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

if (errors.length) {
  console.error("UI 检查发现 " + errors.length + " 个问题：");
  errors.forEach(function (e) { console.error(" - " + e); });
  process.exit(1);
}
console.log("UI 静态检查通过（结构 / 无障碍 / 对比度）");
