## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Project

This is a static Astro 7 site for a TRPG archive that holds **multiple campaigns**. Content lives in Markdown content collections; there is no database and no client framework.

Organization is three layers: **战役 (campaign) → 模组 (module) → 战报 (session)**. There is also a separate `catalog` collection for modules the GM could run: it is inventory, not archive, so it deliberately has no `campaign` and no sessions.

- Site metadata and navigation: `src/config.ts`
- Content schemas: `src/content.config.ts`
- Campaign/module helpers and filtering: `src/lib/modules.ts`
- Client-side collection filter (campaign / module / category buttons): `src/scripts/collection-filter.ts`
- Theme and all styles: `src/styles/global.css`
- Base-path-aware links: `src/lib/url.ts` (`href()`)
- Deployment: `.github/workflows/deploy.yml`

`package.json` pins `sharp` to `0.35.5` through `overrides`: `sharp@0.35.6` declares `@img/sharp-linuxmusl-x64@0.35.6`, which was never published, so `npm ci` hard-fails on Linux while looking fine on Windows. Before touching dependencies, check the lock against a Linux target: `npm ci --dry-run --os=linux --cpu=x64 --libc=musl`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check        # astro check (TypeScript + content schemas)
npm run check:links  # crawl a running server for broken internal links
```

## Content model

- `src/content/campaigns/*.md` — campaigns (`title`, `tagline`, `summary`, `system`, `setting`, `status`, `order`, `tags`)
- `src/content/modules/*.md` — scenarios (`title`, `tagline`, `summary`, `campaign` (required, single id), `system`, `era`, `status`, `order`, `tags`)
- `src/content/catalog/*.md` — runnable modules on the shelf (`title`, `tagline`, `summary`, `system`, `players`, `duration`, `difficulty`, `format`, `status`, `origin?`, `cover?`, `tags`, `order`, `featured`, `module?` (back-reference to an archive module slug), `draft`). No `campaign` by design.
- `src/content/sessions/*.md` — session logs (`title`, `number`, `date`, `summary`, `location`, `status`, `campaign` (required), `module` (optional), `tags`)
- `src/content/characters/*.md` — PCs/NPCs (`name`, `role`, `occupation`, `status`, `summary`, `campaigns[]`, `modules[]`, `relations`)
- `src/content/lore/*.md` — world entries (`title`, `category`, `summary`, `campaigns[]`, `modules[]`, `tags`)
- `src/content/gallery/*.md` — gallery items (`title`, `image`, `caption`, `category`, `campaigns[]`, `modules[]`)
- `src/data/timeline.ts` — timeline events, each optionally tagged with `campaign` and `module`

Ownership rules:

- `campaign` / `module` (singular, on sessions and modules) = which campaign a session belongs to, and which module it is part of.
- `campaigns[]` / `modules[]` (on characters, lore, gallery) = an empty array means **共通**: the entry appears on every campaign and module page. Non-empty restricts it to the listed ids.
- Helpers: `belongs()`, `filterByCampaign()`, `filterByModule()`, `getCampaignMap()`, `getModuleMap()`, `getCampaignsOrdered()`, `getModulesForCampaign()`.

Pages: `/campaigns/`, `/campaigns/[id]/`, `/modules/` (grouped by campaign), `/modules/[id]/`, `/catalog/` (shelf, filtered by status and difficulty), plus global `/sessions/`, `/characters/`, `/lore/`, `/gallery/`, `/timeline/` which carry a campaign filter bar. Catalog cards render as `<div>`, never `<a>`, so their action links are not nested.

Schemas are validated at build time. Adding a field requires updating `src/content.config.ts` and the relevant page/component.

In `src/content.config.ts`, import `defineCollection` from `astro:content` and `z` from `zod`; the `z` re-export from `astro:content` is deprecated in Astro 7.

## Conventions

- Always build links and asset URLs with `href()` from `src/lib/url.ts`, never hardcode `/...`, so GitHub Pages project paths work.
- Render Markdown entries with `import { render } from 'astro:content'` and `await render(entry)`; entries do not have an `entry.render()` method in Astro 7.
- Use `CollectionEntry<'sessions'>` etc. for component props.
- Cards accept optional `campaignMap` / `moduleMap` props; pass them only where the scope chip adds information (global lists, home, module pages), not inside a campaign page.
- Keep Chinese copy; use the existing tone (restrained, atmospheric, no melodrama).
- New images go in `public/images/` and are referenced as `/images/<file>`.
- Do not edit `dist/`, `.astro/`, or `node_modules/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
