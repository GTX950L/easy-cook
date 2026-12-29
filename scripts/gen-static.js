#!/usr/bin/env node
/*
 * 为每道菜生成可被搜索引擎抓取的静态页 r/<id>/index.html，并生成 sitemap.xml / robots.txt
 * 用法：node scripts/gen-static.js           生成并写入
 *       node scripts/gen-static.js --check   只比对，不一致则退出码 1（CI 用，防生成物漂移）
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
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const SITE = "https://gtx950l.github.io/easy-cook/";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function levelName(lv) { return lv === 1 ? "零厨艺" : (lv === 3 ? "熟练" : "做过几次"); }
function spicyName(sp) { return ["不辣", "微辣", "中辣", "重辣"][sp] || "不辣"; }
function jsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

const PAGE_CSS = `
*{box-sizing:border-box}
body{margin:0;background:#FAF6EE;color:#3A332B;font-family:"PingFang SC","Microsoft YaHei","Segoe UI",system-ui,sans-serif;line-height:1.7}
.wrap{max-width:760px;margin:0 auto;padding:22px 18px 56px}
.top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:14px}
.top a{color:#C7402B;text-decoration:none;font-weight:600}
.art{border-radius:16px;overflow:hidden;line-height:0;background:#F3EDE0;border:1px solid #EFE7D3}
.art svg{display:block;width:100%;height:auto}
h1{font-family:"Kaiti SC","STKaiti","KaiTi","楷体",serif;font-size:40px;margin:18px 0 6px;letter-spacing:1px}
.meta{color:#7A6F5E;font-size:14px;margin:0 0 8px}
.badges{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}
.bd{font-size:12px;padding:2px 10px;border-radius:999px;background:#F6F0E1;color:#7A6F5E}
.bd.spicy{background:#FDEBE6;color:#C7402B}.bd.veg{background:#EBF3E1;color:#3F6B22}.bd.money{background:#EAF1FF;color:#1D4ED8}
.cta{display:inline-block;background:#C7402B;color:#fff;text-decoration:none;border-radius:999px;padding:10px 20px;font-size:14px;font-weight:600;margin:4px 0 6px}
h2{font-size:14px;letter-spacing:2px;color:#7A6F5E;margin:26px 0 10px}
ul.ing{list-style:none;margin:0;padding:0;border:1px solid #EFE7D3;border-radius:12px;overflow:hidden;background:#FFFDF8}
ul.ing li{display:flex;justify-content:space-between;gap:16px;padding:10px 14px;font-size:14.5px;border-bottom:1px dashed #EFE7D3}
ul.ing li:last-child{border-bottom:none}
ul.ing li span:last-child{color:#7A6F5E}
ul.ing li.season{background:#FBF7EC;font-size:13.5px}
ol.steps{margin:0;padding-left:22px;font-size:15px}
ol.steps li{margin-bottom:8px;padding-left:4px}
ol.steps li::marker{color:#C7402B;font-weight:700}
.pitfall{margin-top:24px;padding:14px 16px;background:#FDF3EC;border-left:4px solid #C7402B;border-radius:0 12px 12px 0}
.pitfall strong{display:block;font-size:13px;color:#C7402B;letter-spacing:1px;margin-bottom:4px}
.pitfall p{margin:0;font-size:14.5px}
.rel{margin-top:26px;padding-top:16px;border-top:1px dashed #E2D7BE}
.rel h2{margin-top:0}
.rel a{display:inline-block;margin:0 8px 8px 0;padding:5px 12px;border:1.5px solid #E2D7BE;border-radius:999px;color:#3A332B;text-decoration:none;font-size:13px;background:#FFFDF8}
.foot{margin-top:30px;font-size:12.5px;color:#7A6F5E}
.foot a{color:#7A6F5E}
@media (max-width:600px){h1{font-size:32px}}
@media print{body{background:#fff}.cta,.rel{display:none}}
`;

function pageHTML(r) {
  const ing = r.ingredients.map(function (i) {
    return '        <li><span>' + esc(i.name) + '</span><span>' + esc(i.amount) + '</span></li>';
  }).join("\n") + (r.seasoning.length ? '\n        <li class="season"><span>调味</span><span>' + r.seasoning.map(esc).join(" / ") + "</span></li>" : "");
  const steps = r.steps.map(function (s, i) {
    return '        <li><span>' + esc(s) + "</span></li>";
  }).join("\n");
  const desc = r.name + "：" + r.ingredients.length + " 种食材、" + r.tool + "、动手 " + r.active + " 分钟（共 " + r.time + " 分钟），" +
    levelName(r.level) + "、" + spicyName(r.spicy) + "，约 " + r.kcal + " kcal / 人份。易错点：" + r.pitfall;
  const url = SITE + "r/" + r.id + "/";
  const art = (ART[r.id] || "").trim();
  // 相关菜：同厨具优先，取 6 道
  const rel = R.filter(function (x) { return x.id !== r.id && x.tool === r.tool; }).slice(0, 6);
  const relHTML = rel.map(function (x) { return '<a href="../' + x.id + '/">' + esc(x.name) + "</a>"; }).join("");

  const ld = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.name,
    description: desc,
    url: url,
    mainEntityOfPage: url,
    recipeCategory: r.tool,
    recipeCuisine: "家常菜",
    keywords: [r.name, r.main, r.tool, r.scene.join(","), r.spicy >= 1 ? "辣" : "不辣", r.vegan ? "纯素" : ""].filter(Boolean).join(","),
    recipeYield: r.servings,
    prepTime: "PT" + r.active + "M",
    totalTime: "PT" + r.time + "M",
    recipeIngredient: r.ingredients.map(function (i) { return i.name + " " + i.amount; }).concat(r.seasoning),
    recipeInstructions: r.steps.map(function (s) { return { "@type": "HowToStep", text: s }; }),
    author: { "@type": "Organization", name: "一口锅 · easy-cook", url: SITE },
    isPartOf: { "@type": "WebSite", name: "一口锅 · 简单做饭", url: SITE }
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(r.name)} · 一口锅</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#FAF6EE">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../../apple-touch-icon.png" sizes="180x180">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(r.name)} · 一口锅">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og.png">
<meta name="twitter:card" content="summary_large_image">
<style>${PAGE_CSS}</style>
<script type="application/ld+json">${jsonLd(ld)}</script>
</head>
<body>
<div class="wrap">
  <div class="top"><a href="../../">一口锅 · 一件厨具 · 六样食材 · 二十分钟</a><a href="../../#${r.id}">在应用里打开 →</a></div>
  <div class="art">${art}</div>
  <h1>${esc(r.name)}</h1>
  <p class="meta">${r.tool} · 动手 ${r.active} 分钟 · 共 ${r.time} 分钟 · ${esc(r.servings)} · ${r.scene.map(esc).join(" / ")}</p>
  <div class="badges">
    <span class="bd">${levelName(r.level)}</span>
    <span class="bd${r.spicy >= 1 ? " spicy" : ""}">${spicyName(r.spicy)}</span>
    <span class="bd">约 ${r.kcal} kcal / 人份</span>
    <span class="bd">蛋白 ${r.protein} g</span>
    <span class="bd money">≈ ¥${r.cost} / 人份</span>${r.vegan ? '\n    <span class="bd veg">纯素</span>' : ""}
  </div>
  <a class="cta" href="../../#${r.id}">在「一口锅」里打开（开火模式 / 加入本周菜单）</a>
  <h2>食材</h2>
  <ul class="ing">
${ing}
  </ul>
  <h2>步骤</h2>
  <ol class="steps">
${steps}
  </ol>
  <div class="pitfall"><strong>易错点</strong><p>${esc(r.pitfall)}</p></div>${r.prep ? '\n  <p class="meta">需提前：' + esc(r.prep) + "</p>" : ""}${r.reheat ? '\n  <p class="meta">带饭复热：' + esc(r.reheat) + "</p>" : ""}
  <div class="rel">
    <h2>更多${esc(r.tool)}菜谱</h2>
    ${relHTML}
  </div>
  <p class="foot">一口锅 · easy-cook v${esc(pkg.version)} · MIT License · <a href="../../">全部 ${R.length} 道菜谱</a></p>
</div>
</body>
</html>
`;
}

function buildAll() {
  const files = {};
  R.forEach(function (r) {
    files[path.join("r", r.id, "index.html")] = pageHTML(r);
  });
  const urls = [SITE].concat(R.map(function (r) { return SITE + "r/" + r.id + "/"; }));
  files["sitemap.xml"] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(function (u) { return "  <url><loc>" + u + "</loc></url>"; }).join("\n") + "\n</urlset>\n";
  files["robots.txt"] = "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n";
  return files;
}

const files = buildAll();
const check = process.argv.indexOf("--check") !== -1;

if (check) {
  const problems = [];
  Object.keys(files).forEach(function (rel) {
    const p = path.join(root, rel);
    if (!fs.existsSync(p)) { problems.push("缺文件: " + rel); return; }
    const cur = fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
    if (cur !== files[rel]) problems.push("内容过期: " + rel);
  });
  // 多余目录
  const rDir = path.join(root, "r");
  if (fs.existsSync(rDir)) {
    fs.readdirSync(rDir).forEach(function (d) {
      const rel = path.join("r", d, "index.html");
      if (!files[rel]) problems.push("多余的静态页: " + rel);
    });
  }
  if (problems.length) {
    console.error("静态页与数据不一致（共 " + problems.length + " 处），请运行 node scripts/gen-static.js 重新生成：");
    problems.slice(0, 20).forEach(function (x) { console.error(" - " + x); });
    process.exit(1);
  }
  console.log("静态页校验通过：" + R.length + " 道菜 + sitemap + robots 与数据一致");
} else {
  Object.keys(files).forEach(function (rel) {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, files[rel]);
  });
  console.log("已生成 " + R.length + " 个静态菜谱页 + sitemap.xml + robots.txt");
}
