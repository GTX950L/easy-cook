#!/usr/bin/env node
/*
 * easy-cook 准入门槛校验
 * 用法：node scripts/check-recipes.js
 * 检查：字段齐全、id 唯一、食材 ≤6、步骤 ≤5、动手 ≤20、调味未混入食材、svg 完整、filter id 唯一
 */
const path = require("path");

global.window = {};
require(path.join(__dirname, "..", "data", "recipes.js"));
const R = window.RECIPES;

const BASE_SEASONING = ["盐", "油", "生抽", "糖", "醋", "料酒", "水"];
const REQUIRED = ["id", "name", "tool", "time", "active", "scene", "main", "ingredients", "seasoning", "steps", "pitfall", "servings", "svg"];

const errors = [];

if (!Array.isArray(R) || !R.length) {
  errors.push("数据为空或不是数组");
} else {
  const ids = new Set();
  R.forEach(function (r, idx) {
    const tag = r && r.id ? r.id : "#" + idx;
    REQUIRED.forEach(function (k) {
      if (r[k] === undefined) errors.push(tag + ": 缺少字段 " + k);
    });
    if (r.id) {
      if (ids.has(r.id)) errors.push(tag + ": id 重复");
      ids.add(r.id);
    }
    if (!Array.isArray(r.scene) || !r.scene.length) errors.push(tag + ": scene 为空");
    if (!Array.isArray(r.ingredients) || !r.ingredients.length) errors.push(tag + ": ingredients 为空");
    if (r.ingredients && r.ingredients.length > 6) errors.push(tag + ": 食材 " + r.ingredients.length + " 种 > 6");
    if (r.steps && r.steps.length > 5) errors.push(tag + ": 步骤 " + r.steps.length + " 步 > 5");
    if (r.active > 20) errors.push(tag + ": 动手 " + r.active + " 分钟 > 20");
    if (r.active > r.time) errors.push(tag + ": active 大于 time");
    if (r.ingredients) {
      r.ingredients.forEach(function (i) {
        if (BASE_SEASONING.some(function (w) { return i.name === w || i.name.indexOf(w) === 0; })) {
          errors.push(tag + ": 基础调味混进了食材 -> " + i.name);
        }
      });
    }
    if (r.svg) {
      var svg = String(r.svg).trim();
      if (svg.indexOf("<svg") !== 0 || svg.lastIndexOf("</svg>") !== svg.length - 6) {
        errors.push(tag + ": svg 不完整");
      }
    }
  });

  const fids = (R.map(function (r) { return r.svg || ""; }).join("\n").match(/<filter id="[^"]+"/g) || []);
  const uniq = new Set(fids);
  if (fids.length !== uniq.size) errors.push("filter id 重复：共 " + fids.length + " 个，唯一 " + uniq.size + " 个");
}

console.log("菜谱 " + R.length + " 道；filter " + (R.map(function (r) { return r.svg || ""; }).join("\n").match(/<filter id="[^"]+"/g) || []).length + " 个");

if (errors.length) {
  console.error("发现 " + errors.length + " 个问题：");
  errors.forEach(function (e) { console.error(" - " + e); });
  process.exit(1);
}
console.log("门槛校验通过");
