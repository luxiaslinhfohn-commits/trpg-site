import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const campaigns = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/campaigns' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    system: z.string().default('克苏鲁的呼唤 7e'),
    setting: z.string().default(''),
    status: z.enum(['进行中', '已完结', '暂停']).default('进行中'),
    order: z.number().int().nonnegative(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const modules = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/modules' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    campaign: z.string(),
    system: z.string().default('克苏鲁的呼唤 7e'),
    era: z.string().default(''),
    status: z.enum(['已完结', '进行中', '待开始']).default('进行中'),
    order: z.number().int().nonnegative(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * 展示柜：自己手上可以开的团。与 modules 的区别是它还没有（也未必会有）战役档案，
 * 因此不要求 campaign；开团之后用 module 字段回链到真正的档案模组。
 */
const catalog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/catalog' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    system: z.string().default('克苏鲁的呼唤 7e'),
    players: z.string().default(''),
    duration: z.string().default(''),
    difficulty: z.enum(['入门', '进阶', '硬核']).default('进阶'),
    format: z.enum(['线下', '线上', '均可']).default('均可'),
    status: z.enum(['可预约', '待准备', '已带过', '暂不带']).default('可预约'),
    origin: z.string().optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    order: z.number().int().nonnegative(),
    featured: z.boolean().default(false),
    module: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const sessions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sessions' }),
  schema: z.object({
    title: z.string(),
    number: z.number().int().nonnegative(),
    date: z.string(),
    summary: z.string(),
    location: z.string().default('未知'),
    status: z.enum(['已结束', '进行中', '待开始']).default('已结束'),
    campaign: z.string(),
    module: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const characters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/characters' }),
  schema: z.object({
    name: z.string(),
    role: z.enum(['PC', 'NPC']),
    player: z.string().optional(),
    occupation: z.string(),
    status: z.enum(['在世', '失踪', '死亡', '未知']).default('在世'),
    age: z.string().optional(),
    summary: z.string(),
    campaigns: z.array(z.string()).default([]),
    modules: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    relations: z
      .array(
        z.object({
          name: z.string(),
          relation: z.string(),
        }),
      )
      .default([]),
    portrait: z.string().optional(),
  }),
});

const lore = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lore' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['地点', '组织', '神话', '道具', '事件']),
    summary: z.string(),
    campaigns: z.array(z.string()).default([]),
    modules: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    updated: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    caption: z.string(),
    category: z.enum(['地图', '手稿', '立绘', '其他']),
    campaigns: z.array(z.string()).default([]),
    modules: z.array(z.string()).default([]),
    date: z.string().optional(),
  }),
});

export const collections = { campaigns, modules, catalog, sessions, characters, lore, gallery };
