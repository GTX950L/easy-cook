# Changelog

## [1.0.1] — 2026-12-29

### 修复
- 对比度提升到 WCAG AA：`--tomato` → `#C7402B`（4.92:1）、placeholder → `--ink-soft`（4.85:1）、收藏星 → `#8A7E68`（3.92:1）
- 卡片改为 `button.card-open` + 独立收藏按钮，消除 `role="button"` 嵌套；筛选 chip 加 `aria-pressed`
- apple-touch-icon 换成 180×180 PNG；manifest 补 192/512 PNG
- 加 `<noscript>` 兜底

### 新增
- 冰箱食材点选反查（折叠面板，按常用食材多选）
- `scripts/check-ui.js` 静态检查（结构 / 无障碍 / 对比度）+ CI 联动
- README 加 CI badge

## [1.0.0] — 2026-12-29

### 新增
- 24 道极简菜谱（7 种厨具 / 免开火），每道带易错点与手绘 SVG 插画
- 四组筛选：厨具 / 场景 / 时间 / 我的收藏
- 多食材搜索（空格分隔，AND）
- 「今天吃什么」抽取动画
- 详情弹层：复制链接、打印这道菜
- 本地收藏（localStorage）
- favicon / OG / manifest / 404 页
- 门槛校验脚本与 CI

### 修复
- 深链可读可写（后退键可关闭弹层）
- 弹层焦点管理、卡片无障碍标注、筛选结果计数
