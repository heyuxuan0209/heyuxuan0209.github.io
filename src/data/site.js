// 站点基础信息 —— 改这里就能改全站文案
export const site = {
  name: '杰西卡',
  nameEn: 'Jessica',
  title: '杰西卡 · 帮企业把 AI 真正用进业务',
  role: 'AI 产品经理 · FDE · 数字化转型专家',
  tagline: 'build in public',
  pitch: '帮企业把 AI 真正用进业务',
  description:
    '杰西卡，AI 产品人 / FDE / 数字化转型专家。AI 产品 0→1、Agent 工作流落地、企业内部 AI 提效。',
  url: 'https://heyuxuan0209.github.io',
  github: 'https://github.com/heyuxuan0209',
  githubUser: 'heyuxuan0209',
  email: 'heyuxuan00209@gmail.com',
  wechatAccount: '杰西卡聊AI',
};

// 我能帮你做什么 —— 首屏服务标签联动作品墙 + 独立服务板块
export const services = [
  {
    id: 'zero',
    num: '01',
    label: 'AI 产品 0→1',
    title: 'AI 产品 0→1',
    line: '从一个说不清的需求，到能上手体验的 MVP。零售、法律、电商三条线都走过一遍。',
    engage: '合作形式：MVP 共创 / 原型验证 / 场景拆解',
    color: '#b8341e',
    ink: '#fff8ee',
    proof: [
      { name: '商场经营 Agent', href: '#case-mall-operation-system' },
      { name: '法律 AI 咨询助手', href: '#case-lawyer-ai' },
    ],
  },
  {
    id: 'agent',
    num: '02',
    label: 'Agent 工作流落地',
    title: 'Agent 工作流落地',
    line: '把资深专家的判断拆成 Agent 能跑的流程：可追踪、可复用、可沉淀，不只是会说话。',
    engage: '合作形式：业务流程重构 / 多 Agent 链路设计',
    color: '#2a48c9',
    ink: '#f3f4ff',
    proof: [
      { name: '商场经营 Agent', href: '#case-mall-operation-system' },
      { name: '知识工作台', href: '#case-knowledge-workbench' },
    ],
  },
  {
    id: 'boost',
    num: '03',
    label: '企业 AI 提效',
    title: '企业内部 AI 提效',
    line: '打通飞书多维表格、文档、群聊，让 AI 进到团队每天真的在用的工具里。',
    engage: '合作形式：企业 AI 诊断 / 飞书提效工作坊',
    color: '#f4c84a',
    ink: '#1b1a17',
    proof: [
      { name: '知识工作台', href: '#case-knowledge-workbench' },
      { name: 'codex-feishu-bridge', href: 'https://github.com/heyuxuan0209/codex-feishu-bridge', external: true },
    ],
  },
];

// 首屏右侧「作品墙」贴纸（桌面端定位拼贴 + 移动端横向滑动条）
export const workWall = [
  {
    src: '/media/knowledge-workbench-poster.jpg',
    alt: '知识工作台界面',
    cap: '知识工作台',
    href: '#case-knowledge-workbench',
    tags: ['agent', 'boost'],
    x: 66,
    y: 6,
    w: 15,
    r: 3,
  },
  {
    src: '/media/mall-poster.jpg',
    alt: '商场经营 Agent 首页',
    cap: '商场经营 Agent',
    href: '#case-mall-operation-system',
    tags: ['zero', 'agent'],
    x: 83,
    y: 12,
    w: 14,
    r: -4,
  },
  {
    src: '/media/lawyer-ai-poster.jpg',
    alt: '法律 AI 咨询助手界面',
    cap: 'Lawyer-AI',
    href: '#case-lawyer-ai',
    tags: ['zero'],
    x: 70,
    y: 40,
    w: 13,
    r: -2,
  },
  {
    src: '/media/y-line-poster.jpg',
    alt: '人字纪方案漫游首屏',
    cap: '人字纪',
    href: '#case-y-line',
    tags: ['zero'],
    x: 86,
    y: 44,
    w: 12,
    r: 5,
  },
  {
    src: '/media/read-anything-poster.jpg',
    alt: 'read-anything 演示',
    cap: 'read-anything',
    href: '#skills',
    tags: ['boost'],
    x: 66,
    y: 70,
    w: 12,
    r: 4,
  },
  {
    src: '/media/watch-anything-poster.jpg',
    alt: 'watch-anything 演示',
    cap: 'watch-anything',
    href: '#skills',
    tags: ['boost'],
    x: 82,
    y: 74,
    w: 11.5,
    r: -5,
  },
];

// 履历时间轴（修正时间标签对应关系）
export const journey = [
  {
    when: '起点',
    title: '企业数字化落地',
    line: '在企业侧做数字化转型，从系统到流程，一个个项目推到上线。',
  },
  {
    when: '2024–',
    title: 'AI 产品经理',
    line: '零售、法律、电商三条线的 AI 产品 0→1，做出能直接上手的 MVP。',
  },
  {
    when: 'NOW',
    title: '数字化转型顾问 / FDE',
    line: '驻进业务现场，做企业内部 AI 提效和可复用的 Agent 工作流落地。',
    now: true,
  },
  {
    when: '周更',
    title: '公众号「杰西卡聊AI」',
    line: '周更长文，项目复盘与方法论，把踩过的每一个坑公开写出来。',
  },
];

// Hero 里的理念三句话（保留给视频弹层或扩展使用）
export const heroPoints = [
  'AI 吃掉一切不产生理解的杂活；判断、观点、表达，留给人。',
  '不写 PPT 里的 AI，只做每天真的在用的产品。',
  '做的过程公开写出来 —— 踩的坑比结论值钱。',
];

export const cadence = { value: '周更', label: '公众号更新' };

// 关注我 —— 电脑上扫码，手机上复制账号名去 App 里搜更快
export const socials = [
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
    key: 'xiaohongshu',
    name: '小红书',
    handle: '杰西卡 · 111013749',
    copy: { value: '111013749', label: '复制小红书号' },
    note: '为你精读海内外一线 AI builder 的一手观察',
    qr: '/qr/xiaohongshu.jpg',
    accent: '#ff2e4d',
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
    qrBg: '#2b2926',
    accent: '#25f4ee',
  },
];
