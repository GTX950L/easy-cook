# 一口锅 · easy-cook

一件厨具、六样食材、动手二十分钟的家常菜。

[在线打开](https://gtx950l.github.io/easy-cook/) · [English](#english) · [![check](https://github.com/GTX950L/easy-cook/actions/workflows/check.yml/badge.svg)](https://github.com/GTX950L/easy-cook/actions/workflows/check.yml)

![首页截图](screenshot.png)

## 准入门槛

每道菜上架前逐条过：

| 维度 | 硬门槛 |
|---|---|
| 主厨具 | ≤ 1 件：电饭煲 / 炒锅 / 汤锅 / 平底锅 / 微波炉 / 空气炸锅 / 免开火 |
| 食材 | ≤ 6 种（盐、油、生抽、糖、醋、料酒、水不计） |
| 动手时间 | ≤ 20 分钟（机器等待不计） |
| 步骤 | ≤ 5 步 |
| 禁止项 | 焯水、过油、复杂刀工、罕见调料 |

每道菜必须带一条「易错点」。

## 本地预览

直接双击 `index.html` 即可，无需构建、无需服务器、无需联网。

## 首页交互

- 搜索：多食材空格 AND（搜「鸡蛋 番茄」= 两样都有）
- 筛选：厨具 / 场景可多选（同组 OR、跨组 AND），时间单选，我的收藏
- 冰箱反查：点选常见食材，筛出「全都有」的菜
- 排序：按耗时短→长
- 分批显示：每页 12 道，底部「显示更多」——为更多菜品准备
- 状态进 URL：`?tool=汤锅&scene=早餐&q=鸡蛋` 可直接分享、刷新保留
- 详情：上一道 / 下一道（按当前筛选顺序）、复制链接、打印这道菜

## 项目结构

```
easy-cook/
├── index.html              # 入口，CSS/JS 自包含
├── data/recipes.js         # window.RECIPES = [...]，每道菜含内联 SVG 插画
├── scripts/check-recipes.js # 门槛校验脚本
├── scripts/check-ui.js     # 结构 / 无障碍 / 对比度静态检查
├── favicon.svg / apple-touch-icon.png / icon-192.png / icon-512.png
├── manifest.webmanifest
├── og.png / screenshot.png
├── 404.html
├── README.md / CONTRIBUTING.md / CHANGELOG.md
└── LICENSE
```

- 插画是**内联 SVG 字符串**，页面渲染时直接注入 DOM，零外部图片请求，网络受限也能显示。
- 数据放在 `data/recipes.js` 而不是 JSON，避免 `file://` 下 `fetch` 被浏览器拦截。

## 数据格式

```js
{
  id: "tomato-egg",              // 唯一 id，支持 index.html#tomato-egg 直达
  name: "番茄炒蛋",
  servings: "1-2 人份",
  tool: "炒锅",                   // 厨具，决定筛选分组
  time: 10,                      // 总耗时（分钟）
  active: 10,                    // 动手时间（分钟）
  scene: ["下饭", "一人食"],
  main: "鸡蛋",
  ingredients: [{ name: "番茄", amount: "2 个（中等）" }],
  seasoning: ["盐", "糖", "生抽", "油"],
  steps: ["...", "..."],
  pitfall: "蛋一凝固就盛出，回锅只裹汁。",
  svg: "<svg ...>...</svg>"      // 400×300 手绘插画，内联字符串
}
```

## 现有菜谱（100 道）

| 厨具 | 菜谱 |
|---|---|
| 电饭煲（12） | 番茄焖饭、蒸蛋羹、香菇鸡腿焖饭、电饭煲卤鸡腿、腊肠焖饭、电饭煲可乐鸡翅、蒸南瓜、卤蛋、焖排骨、皮蛋瘦肉粥、蒸芋头、红烧肉 |
| 炒锅（20） | 番茄炒蛋、蒜蓉青菜、蛋炒饭、西红柿鸡蛋面、虾仁滑蛋、蒜苔炒肉、青椒炒蛋、红烧豆腐、蒜蓉西兰花、清炒菠菜、洋葱炒蛋、清炒土豆丝、手撕包菜、青椒肉丝、黄瓜炒蛋、韭菜炒蛋、清炒豆芽、西兰花炒虾仁、醋溜白菜、木须肉 |
| 汤锅（14） | 番茄豆腐汤、紫菜蛋花汤、番茄肥牛锅、葱油拌面、白菜豆腐汤、冬瓜排骨汤、玉米胡萝卜汤、白萝卜汤、酸辣汤、丝瓜蛋汤、娃娃菜粉丝汤、番茄土豆汤、菌菇汤、绿豆汤 |
| 平底锅（16） | 煎饺、葱香蛋饼、香煎鸡胸、香煎豆腐、太阳蛋、手抓饼加蛋、松饼、培根煎蛋、煎馒头片、欧姆蛋、糖醋荷包蛋、蒜香煎口蘑、香煎鸡腿排、西多士、煎年糕、香煎藕片 |
| 微波炉（12） | 微波蒸蛋、微波土豆泥、微波燕麦粥、微波金针菇、微波蛋花汤、微波番茄蒸蛋、微波芝士土豆、微波烤肠、微波蒸茄子、微波泡面、微波煮饺子、微波煮玉米 |
| 空气炸锅（12） | 蒜香鸡翅、烤红薯、烤吐司、烤薯角、烤鸡腿、烤鸡块、烤茄子、烤玉米、烤香菇、烤鸡胸、烤香蕉、烤南瓜 |
| 免开火（14） | 凉拌黄瓜、火腿芝士三明治、酸奶水果碗、皮蛋豆腐、糖拌西红柿、凉拌海带丝、凉拌豆腐皮、凉拌莴笋丝、水果沙拉、金枪鱼三明治、牛油果吐司、花生酱香蕉吐司、隔夜燕麦、生菜沙拉 |

## 校验

改完 `data/recipes.js` 跑一遍：

```bash
node scripts/check-recipes.js
```

检查字段齐全、id 唯一、食材 ≤6、步骤 ≤5、动手 ≤20、调味未混入食材、svg 完整、filter id 唯一。

改过 `index.html` 再跑：

```bash
node scripts/check-ui.js
```

检查关键结构、无障碍属性（dialog / aria / 交互嵌套）、关键配色对比度（WCAG AA）。

CI 在每次 push / PR 自动跑这两个脚本。

## 路线

- Phase 1 骨架 + 手绘插画样张（已完成）
- Phase 2 首批 12 道 + 上线 GitHub Pages（已完成）
- Phase 3 扩到 24 → 30 道（已完成）
- Phase 4 打印版、双语 README、冰箱食材点选反查（已完成）
- 场景由首页「场景」筛选覆盖
- v1.1.0 为大量菜品准备：多选筛选、排序、分批显示、URL 状态、详情内上一道/下一道（已完成）
- v2.0.0 扩充到 100 道（已完成）

## 参与

见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

[MIT](LICENSE)

## English

A minimal recipe collection: one tool, at most 6 ingredients, 20 minutes hands-on, at most 5 steps — with hand-drawn inline SVG illustrations.

- Live: https://gtx950l.github.io/easy-cook/
- 100 recipes across 7 tools (rice cooker, wok, soup pot, frying pan, microwave, air fryer, no-cook)
- Every recipe has a one-line pitfall note
- Validate data: `node scripts/check-recipes.js`
- License: MIT
