# 参与

## 加一道菜

1. 对照 README 的准入门槛：1 件厨具、≤6 种食材（基础调味与白名单调味不计）、动手 ≤20 分钟、≤5 步，且不能有焯水 / 过油 / 复杂刀工 / 罕见调料。
2. 在 `data/recipes.js` 末尾按现有格式追加一个对象：`name` / `servings` / `tool` / `time` / `active` / `scene` / `main` / `level` / `spicy` / `kcal` / `protein` / `cost` / `vegan` / `ingredients` / `seasoning` / `steps` / `pitfall`；带饭加 `reheat`，需提前泡发/冷藏加 `prep`。
3. 插画不是写在这个对象里：在 `data/art.js` 按同一 `id` 追加一项，内联 SVG 用 `viewBox="0 0 400 300"`，`<filter id="rough-xxx">` 全站唯一，风格与其余菜一致（暖白纸底、淡彩填充、手绘抖动线条）。
4. 运行 `npm install` 后跑 `npm run check`（数据门槛 / UI 与口径 / jsdom 渲染回归 / 静态页一致），全绿后再提 PR。
5. 改了菜谱或插画，记得 `npm run gen:static` 重新生成 `r/`、`sitemap.xml`、`robots.txt`（生成物不要手改）。

## 改数据字段的约定

- `kcal` / `protein` / `cost` 是**每人份估算**：按生食材常见热量与价格折算，含一勺油的估算，不含常备调味。
- `time` 是从动手到上桌的分钟数；步骤里的明确时长（如「煮 3 分钟」「每面煎 4 分钟」）合计不能超过 `time`；泡发、冷藏等提前准备写进 `prep`。
- 调味只能用 `scripts/check-recipes.js` 里 `SEASONING` 白名单里的词；淀粉等辅料放 `seasoning`，不能放 `ingredients`。
- `servings` 为「1 人份」时 `scene` 必须带「一人食」；`scene` 含「带饭」时必须写 `reheat`。

## 自查

- `index.html` 双击可开，卡片能渲染、筛选和搜索正常。
- 动过 `index.html` 请同时检查 320px 窄屏（手机）没有横向滚动；开火模式、周菜单、冰箱反查、分享卡各走一遍。
- 发版：同步改 `package.json` 的 `version`、`sw.js` 的 `VERSION`、CHANGELOG 顶部新增段落，再跑 `npm run check`。
