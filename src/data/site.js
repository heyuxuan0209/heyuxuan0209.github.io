// 站点基础信息 —— 改这里就能改全站文案
export const site = {
  name: '杰西卡',
  nameEn: 'Jessica',
  title: '杰西卡 · AI 产品人 · build in public',
  role: 'AI 产品人',
  tagline: 'build in public',
  description:
    '数字化转型专家 & FDE & AI 产品经理。把 AI 用在真实工作流里，公开记录每一个项目长大的过程。',
  url: 'https://heyuxuan0209.github.io',
  github: 'https://github.com/heyuxuan0209',
  githubUser: 'heyuxuan0209',
  email: 'heyuxuan00209@gmail.com',
  wechatAccount: '杰西卡聊AI',
};

// Hero 里的三句话（左侧主文案下方）
export const heroPoints = [
  'AI 吃掉一切不产生理解的杂活；判断、观点、表达，留给人。',
  '不写 PPT 里的 AI，只做每天真的在用的产品。',
  '做的过程公开写出来 —— 踩的坑比结论值钱。',
];

// 数字名片里唯一需要手填的一项（其余三项自动算，见 src/data/stats.js）
export const cadence = { value: '周更', label: '公众号更新' };

// 关注我 —— 二维码素材来自 knowledge-workbench/assets
export const socials = [
  {
    key: 'xiaohongshu',
    name: '小红书',
    handle: '杰西卡 · 111013749',
    note: '为你精读海内外一线 AI builder 的一手观察',
    qr: '/qr/xiaohongshu.jpg',
    accent: '#ff2e4d',
  },
  {
    key: 'wechat',
    name: '微信公众号',
    handle: '杰西卡聊AI',
    note: '长文首发地：项目复盘、方法论、踩坑记录',
    qr: '/qr/wechat.jpg',
    accent: '#07c160',
  },
  {
    key: 'shipinhao',
    name: '视频号',
    handle: '杰西卡聊 AI',
    note: '把做产品的过程拍出来',
    qr: '/qr/shipinhao.jpg',
    accent: '#fa9d3b',
  },
  {
    key: 'douyin',
    name: '抖音',
    handle: '@杰西卡 · 2179932674',
    note: 'Learn in public，build in public',
    qr: '/qr/douyin.jpg',
    qrBg: '#2b2926', // 抖音码本身是深底白码，白框会显突兀
    accent: '#25f4ee',
  },
];
