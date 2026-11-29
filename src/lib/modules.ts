import { getCollection } from 'astro:content';
import { href } from './url';

export type ScopeInfo = { title: string; href: string };
export type ScopeMap = Record<string, ScopeInfo>;
/** 兼容旧命名 */
export type ModuleInfo = ScopeInfo;
export type ModuleMap = ScopeMap;

/**
 * 内容归属判断。
 *
 * - 空数组 = 共通内容，出现在所有页面。
 * - 否则只在列出的战役 / 模组页面出现。
 */
export function belongs(entryScopes: string[] | undefined, id: string): boolean {
  if (!entryScopes || entryScopes.length === 0) return true;
  return entryScopes.includes(id);
}

/** 从集合中筛出属于某个模组的条目（按 modules 字段）。 */
export function filterByModule<T extends { data: { modules?: string[] } }>(
  entries: T[],
  moduleId: string,
): T[] {
  return entries.filter((entry) => belongs(entry.data.modules, moduleId));
}

/**
 * 从集合中筛出某个模组页应该展示的条目。
 *
 * 除了模组归属，还要满足战役归属：另一个战役的专属内容不该混进来。
 */
export function entriesForModule<
  T extends { data: { modules?: string[]; campaigns?: string[] } },
>(entries: T[], moduleId: string, campaignId?: string): T[] {
  return entries.filter((entry) => {
    if (campaignId && !belongs(entry.data.campaigns, campaignId)) return false;
    return belongs(entry.data.modules, moduleId);
  });
}

/** 从集合中筛出属于某个战役的条目（按 campaigns 字段）。 */
export function filterByCampaign<T extends { data: { campaigns?: string[] } }>(
  entries: T[],
  campaignId: string,
): T[] {
  return entries.filter((entry) => belongs(entry.data.campaigns, campaignId));
}

/** 加载所有模组，返回 id → { title, href }。 */
export async function getModuleMap(): Promise<ModuleMap> {
  const modules = await getCollection('modules', ({ data }) => !data.draft);
  const map: ModuleMap = {};
  for (const m of modules) {
    map[m.id] = { title: m.data.title, href: href(`/modules/${m.id}/`) };
  }
  return map;
}

/** 加载所有战役，返回 id → { title, href }。 */
export async function getCampaignMap(): Promise<ScopeMap> {
  const campaigns = await getCollection('campaigns', ({ data }) => !data.draft);
  const map: ScopeMap = {};
  for (const c of campaigns) {
    map[c.id] = { title: c.data.title, href: href(`/campaigns/${c.id}/`) };
  }
  return map;
}

/** 按 order 取全部战役条目。 */
export async function getCampaignsOrdered() {
  const campaigns = await getCollection('campaigns', ({ data }) => !data.draft);
  return campaigns.sort((a, b) => a.data.order - b.data.order);
}

/** 某战役下的全部模组（按 order）。 */
export async function getModulesForCampaign(campaignId: string) {
  const modules = await getCollection('modules', ({ data }) => !data.draft);
  return modules
    .filter((m) => m.data.campaign === campaignId)
    .sort((a, b) => a.data.order - b.data.order);
}
