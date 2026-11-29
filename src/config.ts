export const SITE = {
  title: '余烬档案',
  campaign: '多场战役',
  tagline: '每一场战役，都是一群人的档案',
  description: '一个记录跑团战役、模组、角色与旧日传说的档案站。',
  author: '守秘人',
  locale: 'zh-CN',
  nav: [
    { label: '战役', href: '/campaigns/' },
    { label: '模组', href: '/modules/' },
    { label: '战报', href: '/sessions/' },
    { label: '角色', href: '/characters/' },
    { label: '世界观', href: '/lore/' },
    { label: '画廊', href: '/gallery/' },
    { label: '时间线', href: '/timeline/' },
    { label: '房规', href: '/rules/' },
  ],
} as const;
