# 余烬档案 · Ashfall Archive

一个克苏鲁风格的跑团战役记录站，用来展示战报、角色档案、世界观设定、地图手稿、时间线和房规。

- 框架：**Astro 7**（静态输出）
- 内容：**Markdown + Content Collections**（schema 用 `zod` 校验）
- 样式：手写 CSS，无 UI 框架
- 部署：**GitHub Pages**

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 输出到 dist/
npm run preview    # 预览构建结果
```

需要 Node.js **22.23.4+**（推荐 24）。

## 目录结构

```text
trpg-site/
├── public/
│   ├── favicon.svg
│   └── images/                 # 地图、手稿、符号、照片
├── src/
│   ├── components/             # 卡片、标题、标签、筛选按钮
│   ├── content/
│   │   ├── campaigns/          # 战役（最上层）
│   │   ├── modules/            # 模组（归属某个战役，即档案）
│   │   ├── catalog/            # 可带模组（展示柜，不归属战役）
│   │   ├── sessions/           # 战报
│   │   ├── characters/         # 角色
│   │   ├── lore/               # 世界观
│   │   └── gallery/            # 画廊
│   ├── data/timeline.ts        # 时间线数据
│   ├── layouts/BaseLayout.astro
│   ├── lib/                    # href / 日期格式化 / 战役与模组归属筛选
│   ├── pages/                  # 路由
│   ├── scripts/                # 客户端交互（集合筛选）
│   ├── styles/global.css       # 主题与全部样式
│   ├── config.ts               # 站点名称、导航
│   └── content.config.ts       # 内容模型（frontmatter 校验）
├── astro.config.mjs
└── .github/workflows/deploy.yml
```

## 内容层级

站点的组织结构是三层：**战役 → 模组 → 战报**。

- `src/content/campaigns/<slug>.md` —— 一场战役。字段：`title / tagline / summary / system / setting / status / order / tags`，正文写战役介绍与基调。
- `src/content/modules/<slug>.md` —— 模组，必须写 `campaign: <战役 slug>`，`order` 决定它在该战役中的顺序。
- `src/content/catalog/<slug>.md` —— **可带模组（展示柜）**。这是"我手上有什么团可以开"的库存视角，与上面"已经发生过什么"的档案视角刻意分开，因此**不要求 `campaign`**。开团后在档案里另建 `modules` 条目，并在这条上写 `module: <档案模组 slug>`，卡片就会出现回链。
- `src/content/sessions/<slug>.md` —— 战报，必须写 `campaign`；`module` 可选（单场/番外可以不归属任何模组）。
- `characters / lore / gallery` —— 用 `campaigns: []` 和 `modules: []` 标注归属。**两个数组都留空 = 共通内容，出现在所有战役与模组页**。

页面：`/campaigns/` 战役列表、`/campaigns/<id>/` 战役详情（含其下模组、战报、人物、设定、图档、时间线）、`/modules/` 按战役分组的模组列表、`/modules/<id>/` 模组详情、`/catalog/` 可带模组展示柜。战报/角色/世界观/画廊/时间线保留全局页，顶部提供**按战役筛选**按钮（纯客户端，无框架）。展示柜按状态和难度筛选，首页取 `featured: true` 的前三条。

两处浏览辅助：

- **首页战役切换条**（`CampaignSwitcher.astro`）：hero 下方的一排按钮，切换后首页的模组、战报、人物、设定、大事记只显示该战役的内容，战役卡片本身不受影响。
- **战役页模组筛选**（`ModuleFilter.astro`）：模组多于一个时，模组网格下方出现「整个战役 / 各模组」视角条，点下去只保留该模组的战报与专属人物、设定、图档、时间线节点；共通内容继续显示。

筛选的通用约定写在 `src/scripts/collection-filter.ts`：按钮容器 `data-filter-group="<维度>"`，按钮 `data-value`，条目 `data-filterable` + `data-<维度>="值"`；**属性留空 = 共通（任何筛选下都显示）**，若某维度要求必须命中则在条目上加 `data-filter-required="<维度>"`。某个网格被筛空时，`data-empty-note` 会通过 CSS `:has()` 显示一行提示。

## 添加内容

### 战役

在 `src/content/campaigns/` 新建 `.md`：

```yaml
---
title: "阿卡姆余烬"
tagline: "一句话钩子，显示在卡片与标题下方。"
summary: "两三句话概括整场战役，用于卡片与 SEO 描述。"
system: "克苏鲁的呼唤 7e"
setting: "1925 年 · 马萨诸塞州阿卡姆"
status: "已完结"          # 进行中 | 已完结 | 暂停
order: 1
tags: ["阿卡姆", "潮门"]
---
```

### 模组

在 `src/content/modules/` 新建 `.md`：

```yaml
---
title: "雾港"
tagline: "一句话氛围。"
summary: "这个模组在讲什么。"
campaign: "arkham-embers"   # 必填：所属战役 slug
system: "克苏鲁的呼唤 7e"
era: "1925 年秋"
status: "已完结"            # 已完结 | 进行中 | 待开始
order: 1
tags: ["调查", "大学"]
---
```

### 可带模组

在 `src/content/catalog/` 新建 `.md`。展示柜里没有战役归属，也不会自动产生战报、人物和设定：

```yaml
---
title: "黑水溪"
tagline: "一句话氛围钩子。"
summary: "两句话讲清这个模组在讲什么。"
system: "克苏鲁的呼唤 7e"
players: "3–4 人"
duration: "3–4 小时"
difficulty: "入门"        # 入门 | 进阶 | 硬核
format: "均可"            # 线下 | 线上 | 均可
status: "可预约"          # 可预约 | 待准备 | 已带过 | 暂不带
origin: "改编"            # 可选
tags: ["调查", "乡村"]
order: 1
featured: true            # 首页展示前三条
module: ""                # 可选：开团后填档案模组 slug，卡片会显示回链
draft: false
---
```

`src/config.ts` 的 `SITE.contact` 填上邮箱后，未开团的卡片会多一个 mailto 预约按钮；留空则只显示状态。

### 战报

在 `src/content/sessions/` 新建 `.md`，文件名就是 URL slug：

```yaml
---
title: "失踪的教授"
number: 2
date: "2026-09-19"
summary: "一句话摘要，会显示在卡片和 SEO 描述里。"
location: "密斯卡托尼克大学 · 西翼"
status: "已结束"        # 已结束 | 进行中 | 待开始
campaign: "arkham-embers"   # 必填：所属战役 slug
module: "fog-port"          # 可选：所属模组 slug
tags: ["大学", "失踪"]
draft: false
---
```

正文直接用 Markdown 写，支持标题、引用、列表、表格、代码块。

> `number` 只用于同一战役内的场次显示与翻页排序，跨战役可以重复。

### 角色

`src/content/characters/<slug>.md`：

```yaml
---
name: "伊莱亚斯·克罗"
role: "PC"               # PC | NPC
player: "林"             # 可选
occupation: "民俗学教授"
status: "在世"           # 在世 | 失踪 | 死亡 | 未知
age: "47"                # 可选
summary: "一句话介绍。"
campaigns: ["arkham-embers"]   # 留空 = 共通，出现在所有战役页
modules: ["fog-port"]          # 留空 = 该战役下所有模组都显示
tags: ["学者", "神秘学"]
relations:
  - name: "玛戈·贝尔"
    relation: "旧识"
portrait: "/images/xxx.svg"   # 可选；不填则显示姓名首字
---
```

### 世界观

`src/content/lore/<slug>.md`：

```yaml
---
title: "银钥匙"
category: "道具"         # 地点 | 组织 | 神话 | 道具 | 事件
summary: "一句话介绍。"
campaigns: ["arkham-embers"]   # 留空 = 共通
modules: []                    # 留空 = 所有模组
tags: ["遗物", "钥匙"]
updated: "2026-11-16"    # 可选
---
```

### 画廊

图片放在 `public/images/`，然后在 `src/content/gallery/<slug>.md` 引用：

```yaml
---
title: "阿卡姆旧地图"
image: "/images/map-arkham.svg"
caption: "图片说明。"
category: "地图"         # 地图 | 手稿 | 立绘 | 其他
campaigns: ["arkham-embers"]   # 留空 = 共通
modules: ["fog-port"]          # 可选
date: "2026-09-12"       # 可选
---
```

### 时间线

编辑 `src/data/timeline.ts` 里的 `TIMELINE` 数组。`session` 字段填战报的 slug 即可自动链接；`campaign` / `module` 决定它出现在哪个战役页与模组页的时间线段落里。全局 `/timeline/` 会显示全部条目，并可按战役筛选。

## 站点信息

- 站点名称、标语、描述、导航：`src/config.ts`
- 主题色、字体、间距：`src/styles/global.css` 顶部的 `:root` 变量
- 首页文案：`src/pages/index.astro`

## 部署到 GitHub Pages

1. 在 GitHub 新建**空**仓库（不要勾选自动生成 README / .gitignore / license），把本项目推送到 `main` 分支：

   ```bash
   git remote add origin git@github.com:<user>/trpg-site.git
   git push -u origin main
   ```

2. 推送后 `.github/workflows/deploy.yml` 会自动构建并部署。工作流里的 `actions/configure-pages` 会代为开启 Pages，正常情况下不需要手动改 **Settings → Pages**；若部署日志提示 Pages 未启用，再去 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。

`public/.nojekyll` 用于跳过 Jekyll 处理，否则构建产物里的 `/_astro/` 目录会被忽略导致样式丢失。

工作流会自动处理项目页的 base path：

- 仓库名是 `trpg-site` → 部署到 `https://<user>.github.io/trpg-site/`
- 仓库名是 `<user>.github.io` → 部署到根路径

如果使用自定义域名，在 `astro.config.mjs` 里设置 `SITE_URL`（或仓库 Settings → Pages 里绑定域名后由工作流推导），并在仓库 Pages 设置里添加域名。

本地模拟 GitHub Pages 的项目页路径：

```bash
BASE_PATH=/trpg-site npm run build
npm run preview
```

## 部署排查

| 现象 | 原因与处理 |
|---|---|
| `Setup Pages` 步骤失败，日志里没有更多说明 | Pages 尚未开启。仓库 **Settings → Pages → Source** 选 **GitHub Actions**；若账户关闭了 OpenID Connect，在 **账户 Settings → Actions → General** 里打开。工作流在这一步失败时会额外打印 Pages API 的响应。 |
| `Install dependencies` 报 `Missing: @img/sharp-linuxmusl-x64@ from lock file` | `sharp@0.35.6` 声明了一个从未发布的平台包，Windows 上 npm 会静默跳过、Linux 上 `npm ci` 会硬失败。`package.json` 里的 `overrides` 已把 sharp 固定到 `0.35.5`；上游修复后可删除该 override 并重新生成锁文件。 |
| 部署成功但页面样式丢失、`/_astro/` 全 404 | `public/.nojekyll` 被删了，补回来重新部署。 |
| 站点打开后内链跳到根路径 | `BASE_PATH` 没传对。确认工作流里的仓库名推导，或本地用 `BASE_PATH=/<repo>` 复现。 |

本地预先验证 Linux 的安装计划（不会动 `node_modules`）：

```bash
npm ci --dry-run --os=linux --cpu=x64 --libc=musl
```

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建静态站点到 `dist/` |
| `npm run preview` | 本地预览构建结果 |
| `npm run check` | TypeScript / 内容 schema 检查（`astro check`） |
| `npm run check:links` | 爬取本地服务器，检查站内死链 |

## 说明

文中人物、地点与事件均为示例内容，可自行替换。部分设定灵感来自《克苏鲁的呼唤》与公有领域的克苏鲁神话作品。
