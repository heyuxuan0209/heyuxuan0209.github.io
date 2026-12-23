// 首页「写作 · 精选」放哪几篇（按发布时间倒序排列，兼顾代表性与时序清晰）。
// 全部文章在 /writing 归档页，按月分组、加载快，SEO 也吃得到。

export const LIMIT = 3;

export const pin = [
  'https://mp.weixin.qq.com/s/tq8vUI52kRXyn2ZvPDWwwg', // 2026.08.03 你效率提升 10 倍，你们公司为什么没有？
  'https://mp.weixin.qq.com/s/7LPsQAxA_W0pHMr40kSQfg', // 2026.08.02 会说话的 agent，多半不干活
  'https://mp.weixin.qq.com/s/K9t1P6SaO0Bwlo2khO43xg', // 2026.07.29 有些需求，天生说不清
];

// 精选 = pin 里能对上的（保持 pin 的倒序）+ 最新的补齐到 LIMIT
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
