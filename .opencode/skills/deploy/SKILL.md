---
name: Deploy
description: 构建并部署余烬档案到 GitHub Pages，排查 base path 与构建问题
---

## 部署前检查

1. `npm run build` 必须通过。
2. `npm run check` 没有类型错误（可选但推荐）。
3. 检查 `src/data/timeline.ts` 里的 `session` slug 都存在。
4. 检查 `public/images/` 里引用的图片都存在。

## 本地模拟项目页

```bash
BASE_PATH=/trpg-site npm run build
npm run preview
```

Windows PowerShell：

```powershell
$env:BASE_PATH="/trpg-site"; npm run build; npm run preview
```

## GitHub Pages 流程

1. 推送到 `main`。
2. 仓库 Settings → Pages → Source 选择 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 自动构建并部署。
4. 项目页地址：`https://<owner>.github.io/<repo>/`。
5. 用户页（仓库名 `<owner>.github.io`）地址：`https://<owner>.github.io/`。

工作流会自动设置：

- `SITE_URL=https://<owner>.github.io`
- `BASE_PATH=/<repo>`，如果仓库名以 `.github.io` 结尾则为 `/`

## 常见问题

### 样式或图片 404

说明 base path 不对。检查：

- `astro.config.mjs` 的 `base` 是否来自 `BASE_PATH`。
- 页面里是否用了 `href()`，而不是硬编码 `/...`。
- 图片 frontmatter 是否是 `/images/...`，渲染时是否经过 `href()`。

### 部署后 404

- 确认 Pages Source 是 GitHub Actions，不是 “Deploy from a branch”。
- 确认 workflow 成功完成。
- 确认 `dist/` 是构建输出目录。

### 自定义域名

- 在 `astro.config.mjs` 设置 `SITE_URL` 为正式域名。
- 在仓库 Pages 设置里绑定域名。
- 自定义域名部署在根路径时，`BASE_PATH` 应为 `/`。

### 构建失败

- 先看 Actions 日志里的第一条错误。
- 内容 schema 错误会指出文件和字段。
- `render` 相关错误：Astro 7 使用 `import { render } from 'astro:content'`。
