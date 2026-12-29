# 一口锅 · easy-cook

一件厨具、六样食材、动手二十分钟的家常菜。

[在线打开](https://gtx950l.github.io/easy-cook/) · [English](#english) · [![check](https://github.com/GTX950L/easy-cook/actions/workflows/check.yml/badge.svg)](https://github.com/GTX950L/easy-cook/actions/workflows/check.yml)

![首页截图](screenshot.png)

## 准入门槛

每道菜上架前逐条过：

| 维度 | 硬门槛 |
|---|---|
| 主厨具 | ≤ 1 件：电饭煲 / 炒锅 / 汤锅 / 平底锅 / 微波炉 / 空气炸锅 / 免开火 |
| 食材 | ≤ 6 种（基础调味与常备调味不计，白名单见下） |
| 动手时间 | ≤ 20 分钟（机器等待不计） |
| 步骤 | ≤ 5 步 |
| 禁止项 | 焯水、过油、复杂刀工、罕见调料 |

每道菜必须带一条「易错点」。

**调味白名单**（与 `scripts/check-recipes.js` 的 `SEASONING` 保持一致）：

- 基础调味（常备，不计入 6 种）：盐 / 油 / 生抽 / 糖 / 醋 / 料酒 / 水 / 淀粉 / 香油 / 胡椒 / 黑胡椒 / 白胡椒
- 常备甜酸调味（不计入 6 种，第一次可能要买）：蜂蜜 / 红糖 / 沙拉酱 / 柠檬汁
- 风味调味（不计入 6 种，按菜系买一罐能用很久）：豆瓣酱 / 花椒 / 辣椒粉 / 孜然 / 剁椒

白名单之外的调味会直接让校验失败；淀粉等辅料不能混进「食材」。

## 本地预览

直接双击 `index.html` 即可，无需构建、无需服务器、无需联网。

## 首页交互

- **搜索**：多关键词空格 AND；带别名（西红柿↔番茄、地瓜↔红薯、马铃薯↔土豆、卷心菜↔包菜…），调味料、口味（辣 / 不辣）、纯素也能搜
- **筛选**：厨具 / 场景可多选（同组 OR、跨组 AND）；耗时（10 / 20 / 30 分钟内）与动手时间（≤5 / ≤10 分钟）分开；难度（零厨艺 / 做过几次 / 熟练）；口味（不辣 / 辣）；饮食（纯素 / 低卡 ≤450 kcal / 高蛋白 ≥20 g）；我的收藏
- **快捷入口**：第一次做饭 / 今晚 10 分钟 / 明天带饭 / 不开火，一键套用组合筛选（再点一次取消）
- **冰箱反查**：18 个常见食材 + 任意输入（如「豆腐」）；完全匹配之外，下方自动列出「差 1 样也能做」的菜
- **排序**：默认 / 总耗时短→长 / 动手时间短→长（点「排序」循环切换）
- **分批显示**：每页 24 道，底部「显示更多」
- **状态进 URL**：`?tool=汤锅&scene=早餐&q=鸡蛋&amax=10&menu=mapo-tofu` 可直接分享、刷新保留
- **详情**：难度 / 辣度 / 热量 / 蛋白 / 成本徽章；带饭复热提示；设备小贴士与微波安全；「剩下的还能做」；上一道 / 下一道；复制链接；打印；反馈
- **开火模式**：全屏逐步卡片、步骤打勾点、正文里的「N 分钟」自动变可点计时器（响铃 + 震动）、Wake Lock 防锁屏
- **本周菜单与采购清单**：「＋ 加入本周菜单」攒 3–5 道 → 自动分组生成采购清单（蔬菜 / 肉蛋 / 主食 / 调味，标出「含半份」）→ 一键复制；「帮我配 3 道」自动搭一套；菜单随链接分享
- **分享卡**：把插画 + 菜名 + 耗时 + 热量成本 + 易错点画成 720×1080 图片保存
- **反馈**：好吃 / 还行 / 翻车，本地记录并可一键带内容去 GitHub 提 Issue
- **新手小抄**：一勺是多少、陌生术语、设备换算与安全，收在页面底部可展开

## 项目结构

```
easy-cook/
├── index.html               # 入口，CSS/JS 自包含
├── data/recipes.js          # window.RECIPES = [...]，菜谱数据（不含插画）
├── data/art.js              # window.ART = { id: "<svg…>" }，手绘插画，defer 加载
├── sw.js                    # Service Worker：预缓存核心文件，离线可用
├── r/<id>/index.html        # 生成物：每道菜的静态页（SEO / 分享）
├── sitemap.xml / robots.txt # 生成物
├── scripts/check-recipes.js # 数据门槛与一致性校验
├── scripts/check-ui.js      # 结构 / 无障碍 / 对比度 / 口径对账
├── scripts/check-render.js  # jsdom 渲染与交互回归
├── scripts/gen-static.js    # 生成 r/、sitemap.xml、robots.txt（--check 只比对）
├── package.json / package-lock.json
├── favicon.svg / apple-touch-icon.png / icon-192.png / icon-512.png
├── manifest.webmanifest
├── og.png / screenshot.png
├── 404.html
├── .github/                 # CI 与 Issue / PR 模板
├── README.md / CONTRIBUTING.md / CHANGELOG.md
└── LICENSE
```

- 插画是**内联 SVG 字符串**，放在 `data/art.js`，以 `<script defer>` 加载：首屏先出文字与筛选项，插画随后填入，不阻塞解析，零外部图片请求。
- 数据放在 `data/recipes.js` 而不是 JSON，避免 `file://` 下 `fetch` 被浏览器拦截。
- 线上（https）注册 Service Worker：核心文件预缓存，断网 / 地铁里也能打开；发版时同步改 `sw.js` 的 `VERSION`。
- `r/<id>/index.html` 是 `gen-static.js` 的产物，**不要手改**；改数据后重跑 `npm run gen:static`。

## 数据格式

```js
{
  id: "mapo-tofu",               // 唯一 id，支持 index.html#mapo-tofu 直达
  name: "麻婆豆腐",
  servings: "1-2 人份",          // 1 人份 / 1-2 人份 / 2 人份（1 人份必须带「一人食」场景）
  tool: "炒锅",                   // 厨具，决定筛选分组
  time: 12,                      // 从动手到上桌的分钟数（不含提前泡发/冷藏，见 prep）
  active: 12,                    // 动手时间（分钟）
  scene: ["下饭", "带饭"],        // 下饭 / 一人食 / 早餐 / 配菜 / 带饭 / 夜宵
  main: "豆腐",
  level: 2,                      // 1 零厨艺 / 2 做过几次 / 3 熟练
  spicy: 2,                      // 0 不辣 / 1 微辣 / 2 中辣 / 3 重辣
  kcal: 355,                     // 每份热量估算（kcal）
  protein: 28,                   // 每份蛋白估算（g）
  cost: 4,                       // 每份食材成本估算（元，不含常备调味）
  vegan: false,                  // 是否纯素（无肉蛋奶鱼虾及蜂蜜/沙拉酱）
  ingredients: [{ name: "豆腐", amount: "1 块" }],
  seasoning: ["豆瓣酱", "花椒", "生抽", "淀粉", "油"],
  steps: ["...", "..."],
  pitfall: "推豆腐用锅铲背面，别翻搅，不然全碎。",
  prep: "木耳需提前泡发 30 分钟",  // 可选：提前准备说明
  reheat: "微波 2 分钟"            // 带饭场景必填：复热 / 可否隔夜
}
```

- 插画不在此文件，按 `id` 对应 `data/art.js` 里的 `window.ART[id]`。
- `kcal / protein / cost` 为按常见食材与用量的**估算值**（含每人份折算与一勺油估算），用于筛菜参考，不是营养处方；改菜谱时可同步调整。

## 现有菜谱（112 道）

| 厨具 | 菜谱 |
|---|---|
| 电饭煲（13） | 番茄焖饭、蒸蛋羹、香菇鸡腿焖饭、电饭煲卤鸡腿、腊肠焖饭、电饭煲可乐鸡翅、蒸南瓜、卤蛋、焖排骨、皮蛋瘦肉粥、蒸芋头、红烧肉、咖喱鸡腿饭 |
| 炒锅（25） | 番茄炒蛋、蒜蓉青菜、蛋炒饭、西红柿鸡蛋面、虾仁滑蛋、蒜苔炒肉、青椒炒蛋、红烧豆腐、蒜蓉西兰花、清炒菠菜、洋葱炒蛋、清炒土豆丝、手撕包菜、青椒肉丝、黄瓜炒蛋、韭菜炒蛋、清炒豆芽、西兰花炒虾仁、醋溜白菜、木须肉、麻婆豆腐、辣椒炒肉、酸辣土豆丝、宫保鸡丁、黑椒牛柳 |
| 汤锅（16） | 番茄豆腐汤、紫菜蛋花汤、番茄肥牛锅、葱油拌面、白菜豆腐汤、冬瓜排骨汤、玉米胡萝卜汤、白萝卜汤、酸辣汤、丝瓜蛋汤、娃娃菜粉丝汤、番茄土豆汤、菌菇汤、绿豆汤、番茄龙利鱼、泡菜豆腐锅 |
| 平底锅（17） | 煎饺、葱香蛋饼、香煎鸡胸、香煎豆腐、太阳蛋、手抓饼加蛋、松饼、培根煎蛋、煎馒头片、欧姆蛋、糖醋荷包蛋、蒜香煎口蘑、香煎鸡腿排、西多士、煎年糕、香煎藕片、孜然香辣土豆片 |
| 微波炉（13） | 微波蒸蛋、微波土豆泥、微波燕麦粥、微波金针菇、微波蛋花汤、微波番茄蒸蛋、微波芝士土豆、微波烤肠、微波蒸茄子、微波泡面、微波煮饺子、微波煮玉米、剁椒蒸茄子 |
| 空气炸锅（14） | 蒜香鸡翅、烤红薯、烤吐司、烤薯角、烤鸡腿、烤鸡块、烤茄子、烤玉米、烤香菇、烤鸡胸、烤香蕉、烤南瓜、香辣烤鸡翅、蒜香烤鱼柳 |
| 免开火（14） | 凉拌黄瓜、火腿芝士三明治、酸奶水果碗、皮蛋豆腐、糖拌西红柿、凉拌海带丝、凉拌豆腐皮、凉拌莴笋丝、水果沙拉、金枪鱼三明治、牛油果吐司、花生酱香蕉吐司、隔夜燕麦、生菜沙拉 |

## 校验

装一次依赖（jsdom，只用于回归测试）：

```bash
npm install
```

一次跑完四道检查：

```bash
npm run check
```

| 命令 | 检查什么 |
|---|---|
| `node scripts/check-recipes.js` | 字段齐全、门槛数值、调味白名单、步骤时长 ≤ 标注耗时、一人食/带饭口径、配料在步骤中有落点、插画完整、filter id 唯一 |
| `node scripts/check-ui.js` | 关键结构、无障碍（label / dialog / aria）、配色对比度（WCAG AA）、**口径对账**（README 菜品总数与分厨具计数、meta 描述、每页数量、`package.json` / `sw.js` / CHANGELOG 版本一致） |
| `node scripts/check-render.js` | jsdom 真实加载页面：首屏、搜索别名、筛选、冰箱反查与差 1 样、详情、开火模式与计时器、周菜单与采购清单、收藏、反馈、小抄（56 项断言） |
| `node scripts/gen-static.js --check` | 112 个静态菜谱页 + sitemap + robots 与数据一致（防生成物漂移） |

改了菜谱或插画后记得重生成静态页：

```bash
npm run gen:static
```

CI 在每次 push / PR 自动跑 `npm run check`。

## 路线

- Phase 1 骨架 + 手绘插画样张（已完成）
- Phase 2 首批 12 道 + 上线 GitHub Pages（已完成）
- Phase 3 扩到 24 → 30 道（已完成）
- Phase 4 打印版、双语 README、冰箱食材点选反查（已完成）
- v1.1.0 多选筛选、排序、分批显示、URL 状态、上一道/下一道（已完成）
- v2.0.0 扩充到 100 道（已完成）
- v3.0.0 决策与执行闭环（已完成）：辣味菜 8 道 + 牛肉/鱼 4 道 → 112 道；开火模式与计时器；本周菜单与采购清单；冰箱反查放宽为「差 1 样」+ 任意食材；难度/辣度/热量/蛋白/成本/纯素/带饭复热字段与筛选；离线 PWA；独立静态页与 sitemap；分享卡；反馈；新手小抄；口径对账进 CI

## 参与

见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

[MIT](LICENSE)

## English

A minimal recipe collection: one tool, at most 6 ingredients, 20 minutes hands-on, at most 5 steps — with hand-drawn inline SVG illustrations.

- Live: https://gtx950l.github.io/easy-cook/
- 112 recipes across 7 tools (rice cooker, wok, soup pot, frying pan, microwave, air fryer, no-cook)
- Each recipe carries spiciness, difficulty, per-serving calories / protein / cost, and a one-line pitfall note
- Cook mode with per-step timers, weekly menu with auto shopping list, pantry reverse search ("missing only 1 ingredient"), offline PWA, share card, per-recipe static SEO pages
- Validate: `npm run check` · License: MIT
