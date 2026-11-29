---
name: Content Editor
description: 向余烬档案添加或修改战役、模组、可带模组、战报、角色、世界观、画廊条目
---

## 目标

以最小改动添加内容，保持 frontmatter 合法、归属正确、链接正确、构建通过。

## 层级约定

战役（campaign）→ 模组（module）→ 战报（session）。

- 战报：`campaign` 必填，`module` 可选。
- 模组：`campaign` 必填。
- 角色 / 世界观 / 画廊：`campaigns: []` 与 `modules: []`，**留空 = 共通**，会出现在所有战役页与模组页。
- **可带模组（`catalog`）是独立的展示柜，不属于上面的层级**：不写 `campaign`，也不会自动带出战报、人物与设定。开团后在 `modules/` 另建档案条目，再在展示柜条目上写 `module: <档案模组 slug>`，卡片就会出现「已开团 · 查看档案」回链。

## 通用步骤

1. 确定内容类型：战役 / 模组 / 可带模组 / 战报 / 角色 / 世界观 / 画廊。
2. 在对应目录新建 kebab-case 的 `.md` 文件，文件名就是 URL slug。
3. 按 `src/content.config.ts` 的 schema 填写 frontmatter，并写对归属字段。
4. 正文用 Markdown；标题从 `##` 开始，不要重复页面 `<h1>`。
5. 需要出现在时间线上时，更新 `src/data/timeline.ts`（带上 `campaign` / `module`）。
6. 运行 `npm run build` 与 `npm run check` 验证 schema 和类型。
7. 如涉及图片，把文件放进 `public/images/`，frontmatter 用 `/images/<file>`。

## 战役 frontmatter

```yaml
title: "战役名"
tagline: "一句话钩子"
summary: "两三句话概括"
system: "克苏鲁的呼唤 7e"
setting: "1925 年 · 马萨诸塞州阿卡姆"
status: "进行中"   # 进行中 | 已完结 | 暂停
order: 1
tags: ["标签"]
```

## 模组 frontmatter

```yaml
title: "模组名"
tagline: "一句话氛围"
summary: "这个模组在讲什么"
campaign: "arkham-embers"   # 必填，战役 slug
system: "克苏鲁的呼唤 7e"
era: "1925 年秋"
status: "已完结"            # 已完结 | 进行中 | 待开始
order: 1
tags: ["标签"]
```

## 可带模组 frontmatter

```yaml
title: "黑水溪"
tagline: "一句话氛围钩子"
summary: "两句话讲清这个模组在讲什么"
system: "克苏鲁的呼唤 7e"
players: "3–4 人"
duration: "3–4 小时"
difficulty: "入门"     # 入门 | 进阶 | 硬核
format: "均可"         # 线下 | 线上 | 均可
status: "可预约"       # 可预约 | 待准备 | 已带过 | 暂不带
origin: "改编"         # 可选
tags: ["调查", "乡村"]
order: 1
featured: true         # 首页取前三条
module: ""             # 可选：开团后填档案模组 slug
draft: false
```

`cover` 可选，写 `/images/<file>`；不填时卡片用首字纹样占位。预约按钮依赖 `src/config.ts` 的 `SITE.contact`，留空则不显示。

## 战报 frontmatter

```yaml
title: "标题"
number: 5
date: "2026-10-17"
summary: "一句话摘要"
location: "地点"
status: "已结束"   # 已结束 | 进行中 | 待开始
campaign: "arkham-embers"   # 必填
module: "fog-port"          # 可选
tags: ["标签"]
draft: false
```

## 角色 frontmatter

```yaml
name: "姓名"
role: "PC"        # PC | NPC
player: "玩家"    # 可选
occupation: "职业"
status: "在世"    # 在世 | 失踪 | 死亡 | 未知
age: "年龄"       # 可选
summary: "一句话介绍"
campaigns: ["arkham-embers"]   # 留空 = 共通
modules: ["fog-port"]          # 留空 = 该战役下所有模组
tags: ["标签"]
relations:
  - name: "另一个角色的 name"
    relation: "关系"
portrait: "/images/xxx.svg"  # 可选
```

## 世界观 frontmatter

```yaml
title: "标题"
category: "地点"  # 地点 | 组织 | 神话 | 道具 | 事件
summary: "一句话介绍"
campaigns: ["arkham-embers"]   # 留空 = 共通
modules: []
tags: ["标签"]
updated: "2026-11-20"  # 可选
```

## 画廊 frontmatter

```yaml
title: "标题"
image: "/images/file.svg"
caption: "说明"
category: "地图"  # 地图 | 手稿 | 立绘 | 其他
campaigns: ["arkham-embers"]   # 留空 = 共通
modules: ["fog-port"]          # 可选
date: "2026-09-12"  # 可选
```

## 新建一场战役要动哪些文件

1. `src/content/campaigns/<slug>.md` —— 战役本体。
2. 该战役的 `src/content/modules/*.md`（可选，单发团可以不建）。
3. 各 `src/content/sessions/*.md` 写上 `campaign: <slug>`。
4. 新角色 / 设定 / 图档写上 `campaigns: [<slug>]`；跨战役共通的留空。
5. `src/data/timeline.ts` 加事件，带 `campaign`（和 `module`）。
6. 战役与模组页面会自动生成，无需新增 `.astro` 文件；若要加导航项，改 `src/config.ts`。

## 展示柜条目开团后要动哪些文件

1. 在 `src/content/modules/<slug>.md` 新建档案模组，写 `campaign: <战役 slug>`。
2. 在对应 `src/content/catalog/<slug>.md` 上写 `module: <档案模组 slug>`，并把 `status` 改成 `已带过`。
3. 该战役的战报写 `module: <档案模组 slug>`；专属人物 / 设定 / 图档在 `modules: []` 里填上它。
4. 卡片会自动出现「已开团 · 查看档案」回链，不需要改 `.astro`。

## 交叉引用

- 展示柜的 `module` 和战报的 `module` 都必须是 `src/content/modules/` 里真实存在的 slug；展示柜条目本身不是档案模组。
- 时间线在 `src/data/timeline.ts`；`session` 字段必须填真实战报 slug，`campaign` / `module` 必须填真实 slug。
- 角色关系里的 `name` 必须和另一个角色 frontmatter 的 `name` 完全一致，才能自动链接。
- 战报详情页的上一场/下一场在**同一战役内**按 `number` 排序生成；模组翻页在同一战役内按 `order`；战役翻页按 `order`。
- slug 写错不会报错，只会让内容从对应页面消失——改完跑一次 build 并检查页面计数。

## 注意

- 不要在 Markdown 里写站内绝对路径链接；需要链接时用 `href()` 或在 Astro 页面里生成。
- 日期用 `YYYY-MM-DD` 字符串。
- 中文引号、破折号可以正常使用；YAML 值含冒号时加引号。
- 改了内容集合后重启 dev server（`astro dev stop` 再 `astro dev --background`），否则 `npm run check:links` 会误报 404。
