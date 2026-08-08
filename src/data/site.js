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

// 关于我 —— <mark> 用 **双星号** 标出来，About.astro 会渲染成高亮
export const about = {
  paragraphs: [
    '**杰西卡**，AI 产品人 / 数字化转型专家 / FDE。不写 PPT 里的 AI，只做每天真的在用的产品。',
    '过去几年一直在做企业侧的数字化落地，现在把重心放在「让 AI 真的进到别人的工作流里」这件事上 —— 从需求怎么说清楚，到 agent 怎么不瞎干活，全部公开写出来。',
    '做的过程公开写出来 —— **踩的坑比结论值钱**。',
  ],
  chips: ['AI 产品经理', 'FDE', '数字化转型', 'Claude Code', '飞书生态', 'build in public'],
  experience: [
    { role: '数字化转型顾问 / FDE', note: '企业内部 AI 提效、Agent 工作流落地', when: 'NOW' },
    { role: 'AI 产品经理', note: '零售 / 法律 / 电商三条线的 AI 产品 0→1', when: '2024–' },
    { role: '公众号「杰西卡聊AI」', note: '周更长文，项目复盘与方法论', when: '周更' },
  ],
};

// 关注我 —— 二维码素材来自 knowledge-workbench/assets
// copy: 卡片上的一键复制按钮。扫码只在电脑上管用，手机上复制账号名去 App 里搜更快。
export const socials = [
  {
    key: 'xiaohongshu',
    name: '小红书',
    handle: '杰西卡 · 111013749',
    copy: { value: '111013749', label: '复制小红书号' },
    note: '为你精读海内外一线 AI builder 的一手观察',
    qr: '/qr/xiaohongshu.jpg',
    accent: '#ff2e4d',
  },
  {
    key: 'wechat',
    name: '微信公众号',
    handle: '杰西卡聊AI',
    copy: { value: '杰西卡聊AI', label: '复制公众号名' },
    note: '长文首发地：项目复盘、方法论、踩坑记录',
    qr: '/qr/wechat.jpg',
    accent: '#07c160',
  },
  {
    key: 'shipinhao',
    name: '视频号',
    handle: '杰西卡聊 AI',
    copy: { value: '杰西卡聊 AI', label: '复制视频号名' },
    note: '把做产品的过程拍出来',
    qr: '/qr/shipinhao.jpg',
    accent: '#fa9d3b',
  },
  {
    key: 'douyin',
    name: '抖音',
    handle: '@杰西卡 · 2179932674',
    copy: { value: '2179932674', label: '复制抖音号' },
    note: 'Learn in public，build in public',
    qr: '/qr/douyin.jpg',
    qrBg: '#2b2926', // 抖音码本身是深底白码，白框会显突兀
    accent: '#25f4ee',
  },
];
