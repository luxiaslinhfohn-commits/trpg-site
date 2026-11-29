---
name: Project Guide
description: 余烬档案项目的结构、命令、内容模型和修改约定
---

## 项目是什么

一个 Astro 7 静态站点，用于展示多场 TRPG 跑团战役：战役、模组、战报、角色、世界观、画廊、时间线、房规，另有独立的「可带模组」展示柜。

- 无数据库、无客户端框架、无后端（筛选按钮是原生 JS）。
- 内容存放在 Markdown content collections 中，构建时校验 frontmatter。
- 层级结构：**战役 → 模组 → 战报**；角色/世界观/画廊用数组标注归属，空数组 = 共通内容。
- `catalog` 是独立的「可带模组」展示柜（库存视角），不属于三层档案结构，也不要求 `campaign`。
- 部署到 GitHub Pages，必须兼容项目页的 base path。

## 常用命令

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check        # astro check：TypeScript + 内容 schema
npm run check:links  # 爬取本地服务器，检查站内死链
```

开发服务器用后台模式：`astro dev --background`，用 `astro dev status` / `astro dev logs` / `astro dev stop` 管理。改完内容集合后记得重启 dev server，否则 `check:links` 会因缓存报 404。

## 关键文件

- `src/config.ts`：站点名称、标语、描述、导航
- `src/content.config.ts`：七个内容集合的 zod schema（campaigns / modules / catalog / sessions / characters / lore / gallery）
- `src/styles/global.css`：全部主题与布局样式
- `src/lib/url.ts`：`href()`，处理 GitHub Pages base path
- `src/lib/format.ts`：日期与姓名首字
- `src/lib/modules.ts`：战役/模组归属判断与映射（`belongs` / `filterByCampaign` / `filterByModule` / `getCampaignMap` / `getModuleMap` / `getCampaignsOrdered` / `getModulesForCampaign`）
- `src/scripts/collection-filter.ts`：客户端筛选。约定 `data-filter-group="<维度>"`（按钮容器）+ `data-value`（按钮）+ `data-filterable` + `data-<维度>="值"`（条目）。属性留空 = 共通，任何筛选下都显示；需要强制命中时给条目加 `data-filter-required="<维度>"`。组件会自行调用 `initCollectionFilter(document)`，同页多组件只初始化一次。
- `src/data/timeline.ts`：时间线事件（可带 `campaign` / `module`）
- `src/layouts/BaseLayout.astro`：全站 HTML、导航、页脚、SEO
- `.github/workflows/deploy.yml`：GitHub Pages 部署

## 内容位置

- `src/content/campaigns/<slug>.md`
- `src/content/modules/<slug>.md`
- `src/content/catalog/<slug>.md`
- `src/content/sessions/<slug>.md`
- `src/content/characters/<slug>.md`
- `src/content/lore/<slug>.md`
- `src/content/gallery/<slug>.md`
- 图片：`public/images/`

## 页面路由

- `/` 首页：战役 → 模组 → 可带模组 → 最新战报 → 人物 → 设定 → 大事记 → 档案室
- `/campaigns/`、`/campaigns/[id]/` 战役列表与汇总页
- `/modules/`（按战役分组）、`/modules/[id]/` 模组详情
- `/catalog/` 可带模组展示柜：按状态和难度筛选，首页取 `featured: true` 的前三条
- `/sessions/`、`/sessions/[id]/`、`/characters/`、`/characters/[id]/`、`/lore/`、`/lore/[id]/`、`/gallery/`、`/timeline/` 全局页，除战报详情外都带战役筛选条
- `/rules/`、`/about/`、404

## 修改约定

1. 所有站内链接和资源 URL 用 `href()`，不要硬编码 `/sessions/` 这类根路径。
2. Astro 7 用 `import { render } from 'astro:content'`，然后 `await render(entry)`；不要用 `entry.render()`。
3. `src/content.config.ts` 里 `z` 从 `zod` 导入，不要从 `astro:content` 导入（后者已废弃）。
4. 新增 frontmatter 字段时，同时更新 `src/content.config.ts` 和对应页面/组件。
5. 战报必须有 `campaign`；`module` 可选。角色/设定/画廊的 `campaigns` / `modules` 留空表示共通。`catalog` 条目反之：不写 `campaign`，开团后只写 `module` 回链到档案模组 slug。
6. 卡片组件（SessionCard / CharacterCard / LoreCard / ModuleCard）接受可选 `campaignMap` / `moduleMap`：只在归属信息有价值时传（全局列表、首页、模组页），战役详情页不传，避免重复标签。
7. 保持中文文案和现有语气：克制、带氛围，不煽情。
8. 新增图片放 `public/images/`，frontmatter 里写 `/images/<file>`。
9. 不要编辑 `dist/`、`.astro/`、`node_modules/`。

## 完成标准

- `npm run build` 与 `npm run check` 通过（0 error）。
- 重启 dev server 后 `npm run check:links` 无死链。
- 时间线里的 `session` 必须对应真实战报 slug，`campaign` / `module` 对应真实 slug。
- 战报翻页、模组翻页、战役翻页都限定在同一父级范围内。
