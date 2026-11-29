// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 项目页会部署在 /<repo-name>/ 下。
// 本地开发时 BASE_PATH 不设置，默认使用根路径。
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://example.github.io',
  base,
  trailingSlash: 'ignore',
});
