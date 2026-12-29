#!/usr/bin/env node
/*
 * easy-cook 准入门槛与数据一致性校验
 * 用法：node scripts/check-recipes.js
 * 检查：字段齐全 / 门槛数值 / 调味白名单 / 用时与步骤对齐 / 份量与场景口径 /
 *       配料在步骤中有落点 / 插画与 filter id 唯一
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const win = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "recipes.js"), "utf8"), { window: win });
const R = win.RECIPES;
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "art.js"), "utf8"), { window: win });
const ART = win.ART || {};

// 准入门槛（与 README 保持一致）
const TOOLS = ["电饭煲", "炒锅", "汤锅", "平底锅", "微波炉", "空气炸锅", "免开火"];
const SCENES = ["下饭", "一人食", "早餐", "配菜", "带饭", "夜宵"];
const BASE_ING = ["盐", "油", "生抽", "糖", "醋", "料酒", "水", "淀粉"]; // 这些不能出现在「食材」里
const SEASONING = [
  "盐", "油", "生抽", "糖", "醋", "料酒", "水", "淀粉", "香油", "胡椒", "黑胡椒", "白胡椒",
  "蜂蜜", "红糖", "沙拉酱", "柠檬汁", "豆瓣酱", "花椒", "辣椒粉", "孜然", "剁椒"
];
const REQUIRED = ["id", "name", "servings", "tool", "time", "active", "scene", "main", "level", "spicy", "kcal", "protein", "cost", "vegan", "ingredients", "seasoning", "steps", "pitfall"];

const errors = [];
function need(cond, msg) { if (!cond) errors.push(msg); }

function stepMinutes(s) {
  let t = 0;
  let m;
  const re = /(\d+(?:\.\d+)?)\s*(?:分\s*钟?|分\s*\d+\s*秒|小时)/g;
  while ((m = re.exec(s))) {
    let v = Number(m[1]);
    if (/小时/.test(m[0])) v *= 60;
    t += v;
  }
  if (/每面/.test(s)) t *= 2;
  if (/半小时/.test(s)) t += 30;
  return t;
}

if (!Array.isArray(R) || !R.length) {
  errors.push("数据为空或不是数组");
} else {
  const ids = new Set(), names = new Set();
  R.forEach(function (r, idx) {
    const tag = r && r.id ? r.id : "#" + idx;
    REQUIRED.forEach(function (k) {
      if (r[k] === undefined) errors.push(tag + ": 缺少字段 " + k);
    });
    if (r.id) {
      if (ids.has(r.id)) errors.push(tag + ": id 重复");
      ids.add(r.id);
    }
    if (r.name) {
      if (names.has(r.name)) errors.push(tag + ": 菜名重复 " + r.name);
      names.add(r.name);
    }
    need(TOOLS.indexOf(r.tool) !== -1, tag + ": 厨具不在白名单 -> " + r.tool);
    need(["1 人份", "1-2 人份", "2 人份"].indexOf(r.servings) !== -1, tag + ": servings 取值异常 -> " + r.servings);
    need(Array.isArray(r.scene) && r.scene.length > 0, tag + ": scene 为空");
    if (Array.isArray(r.scene)) {
      r.scene.forEach(function (s) { need(SCENES.indexOf(s) !== -1, tag + ": 场景不在白名单 -> " + s); });
      if (r.servings === "1 人份") need(r.scene.indexOf("一人食") !== -1, tag + ": 1 人份必须带「一人食」场景");
      if (r.scene.indexOf("带饭") !== -1) need(!!r.reheat, tag + ": 带饭菜谱必须写 reheat 复热方式");
    }
    need(Number.isInteger(r.time) && r.time > 0, tag + ": time 异常");
    need(Number.isInteger(r.active) && r.active > 0, tag + ": active 异常");
    need(r.active <= 20, tag + ": 动手 " + r.active + " 分钟 > 20");
    need(r.active <= r.time, tag + ": active 大于 time");
    need(r.level === 1 || r.level === 2 || r.level === 3, tag + ": level 只能是 1/2/3");
    need(Number.isInteger(r.spicy) && r.spicy >= 0 && r.spicy <= 3, tag + ": spicy 只能是 0-3");
    need(typeof r.vegan === "boolean", tag + ": vegan 必须是布尔值");
    need(typeof r.kcal === "number" && r.kcal > 0 && r.kcal < 1500, tag + ": kcal 异常 -> " + r.kcal);
    need(typeof r.protein === "number" && r.protein >= 0 && r.protein <= 100, tag + ": protein 异常 -> " + r.protein);
    need(typeof r.cost === "number" && r.cost > 0 && r.cost <= 60, tag + ": cost 异常 -> " + r.cost);
    need(Array.isArray(r.ingredients) && r.ingredients.length >= 1, tag + ": ingredients 为空");
    need(!r.ingredients || r.ingredients.length <= 6, tag + ": 食材 " + (r.ingredients || []).length + " 种 > 6");
    need(Array.isArray(r.steps) && r.steps.length >= 1, tag + ": steps 为空");
    need(!r.steps || r.steps.length <= 5, tag + ": 步骤 " + (r.steps || []).length + " 步 > 5");

    if (r.ingredients) {
      r.ingredients.forEach(function (i) {
        need(BASE_ING.some(function (w) { return i.name === w || i.name.indexOf(w) === 0; }) === false,
          tag + ": 基础调味混进了食材 -> " + i.name);
        need(i.amount && String(i.amount).trim().length > 0, tag + ": 食材缺用量 -> " + i.name);
      });
    }
    if (r.seasoning) {
      r.seasoning.forEach(function (s) {
        need(SEASONING.indexOf(s) !== -1, tag + ": 调味不在白名单 -> " + s);
      });
    }
    // 配料需在菜名/步骤/易错点里至少有一个字面落点（防「配料表有、步骤没用」）
    if (r.ingredients && r.steps && r.name) {
      const text = r.name + r.steps.join("") + (r.pitfall || "");
      r.ingredients.forEach(function (i) {
        const chars = Array.from(i.name).filter(function (c) { return "（）()".indexOf(c) === -1; });
        need(chars.some(function (c) { return text.indexOf(c) !== -1; }), tag + ": 配料「" + i.name + "」在步骤/易错点里没出现");
      });
    }
    // 步骤里的明确时长不能超过标注耗时
    if (r.steps && typeof r.time === "number") {
      const sum = r.steps.reduce(function (acc, s) { return acc + stepMinutes(s); }, 0);
      need(sum <= r.time + 1, tag + ": 步骤时长合计 " + sum + " 分钟 > 标注 " + r.time + " 分钟");
    }
    // 插画
    const svg = ART[r.id];
    need(!!svg, tag + ": 缺少插画（data/art.js）");
    if (svg) {
      const s = String(svg).trim();
      need(s.indexOf("<svg") === 0 && s.lastIndexOf("</svg>") === s.length - 6, tag + ": svg 不完整");
      need(/viewBox="0 0 400 300"/.test(s), tag + ": svg viewBox 不是 400×300");
    }
  });

  Object.keys(ART).forEach(function (id) { need(ids.has(id), "art.js 多出无主插画 -> " + id); });

  const allSvg = Object.keys(ART).map(function (k) { return ART[k] || ""; }).join("\n");
  const fids = allSvg.match(/<filter id="[^"]+"/g) || [];
  need(fids.length === Object.keys(ART).length, "filter 数与菜谱数不一致：filter " + fids.length + " / 菜谱 " + Object.keys(ART).length);
  need(new Set(fids).size === fids.length, "filter id 重复：共 " + fids.length + " 个，唯一 " + new Set(fids).size + " 个");

  // 汇总
  const byTool = {};
  R.forEach(function (r) { byTool[r.tool] = (byTool[r.tool] || 0) + 1; });
  console.log("菜谱 " + R.length + " 道 · 插画 " + Object.keys(ART).length + " 幅 · filter " + fids.length + " 个");
  console.log("厨具分布：" + TOOLS.map(function (t) { return t + " " + (byTool[t] || 0); }).join(" / "));
  console.log("辣度分布：不辣 " + R.filter(function (r) { return r.spicy === 0; }).length +
    " / 微辣 " + R.filter(function (r) { return r.spicy === 1; }).length +
    " / 中辣 " + R.filter(function (r) { return r.spicy === 2; }).length +
    " / 重辣 " + R.filter(function (r) { return r.spicy === 3; }).length +
    " · 纯素 " + R.filter(function (r) { return r.vegan; }).length);
  console.log("难度分布：零厨艺 " + R.filter(function (r) { return r.level === 1; }).length +
    " / 做过几次 " + R.filter(function (r) { return r.level === 2; }).length +
    " / 熟练 " + R.filter(function (r) { return r.level === 3; }).length);
}

if (errors.length) {
  console.error("发现 " + errors.length + " 个问题：");
  errors.forEach(function (e) { console.error(" - " + e); });
  process.exit(1);
}
console.log("门槛校验通过");
