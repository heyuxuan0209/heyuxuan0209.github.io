// 首页「写作 · 精选」放哪几篇。
//
// 为什么不放全部：首页是转化页，不是档案页。9 篇还能平铺，30 篇就是灾难。
// 全部文章在 /writing 归档页，按月分组、不放封面、加载快，SEO 也吃得到。
//
// 挑选标准（按优先级，pin 里手动排）：
//   1. 配作品 —— 写的是站上某个项目的踩坑复盘，让文章和作品互相背书
//   2. 观点   —— 标题本身就是一句判断，转发率最高、最能代表在想什么
//   3. 时效类降权 —— 会议见闻、行业新闻，过了就往归档挪
//
// pin 里写文章 URL（公众号链接，和 articles.json 里的一致）。
// 不足 LIMIT 篇时用最新的自动补齐，所以这里留空也不会出事。
// 注意：articles.json 会被 scripts/fetch-feishu.mjs 覆写，所以精选名单单独放这个文件。

export const LIMIT = 6;

export const pin = [
  // 观点
  'https://mp.weixin.qq.com/s/7LPsQAxA_W0pHMr40kSQfg', // 会说话的 agent，多半不干活
  // 配作品 · 知识工作台 / vibecoding
  'https://mp.weixin.qq.com/s/K9t1P6SaO0Bwlo2khO43xg', // 有些需求，天生说不清
  'https://mp.weixin.qq.com/s/akZzzcSb27Wuvc5PrS1kSQ', // 「说清楚」只对了一半
  // 观点
  'https://mp.weixin.qq.com/s/tq8vUI52kRXyn2ZvPDWwwg', // 你效率提升 10 倍，你们公司为什么没有？
  'https://mp.weixin.qq.com/s/aCpTVy8ifztEbFLcPbeb3A', // AI 早就够强了，是我们把它拴住了
  // 配作品 · read-anything
  'https://mp.weixin.qq.com/s/s5Q8wZU85Wxt0tlJC_Ng4w', // 收藏夹从「稍后读」变成「已读懂」
];

// 精选 = pin 里能对上的（保持 pin 的顺序）+ 最新的补齐到 LIMIT
export function pickFeatured(all) {
  const byUrl = new Map((all ?? []).map((a) => [a.url, a]));
  const picked = pin.map((u) => byUrl.get(u)).filter(Boolean);
  const seen = new Set(picked.map((a) => a.url));
  for (const a of all ?? []) {
    if (picked.length >= LIMIT) break;
    if (!seen.has(a.url)) picked.push(a);
  }
  return picked.slice(0, LIMIT);
}
