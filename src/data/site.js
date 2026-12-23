// 站点基础信息 —— 改这里就能改全站文案
export const site = {
  name: '杰西卡',
  nameEn: 'Jessica',
  title: '杰西卡 · 把复杂决策做成 AI 工作台',
  role: '独立 AI 产品人 · 前头部 AI 公司产品负责人 · Build in Public',
  tagline: 'build in public',
  pitch: '把复杂决策，做成每天真的在用的 AI 工作台',
  description:
    '杰西卡，独立 AI 产品人 / 前头部 AI 公司产品负责人。把复杂决策做成每天真的在用的 AI 工作台，公开记录项目与踩坑。',
  url: 'https://heyuxuan0209.github.io',
  github: 'https://github.com/heyuxuan0209',
  githubUser: 'heyuxuan0209',
  email: 'heyuxuan00209@gmail.com',
  wechatAccount: '杰西卡聊AI',
};

// 我在做的三件事 —— 首屏标签联动作品墙 + 独立三色主线板块
export const services = [
  {
    id: 'agent',
    num: '01',
    label: '行业决策 Agent',
    title: '行业决策 Agent',
    line: '把资深专家在复杂业务里的经验判断，拆成可复用、可追踪的 AI 决策链路——覆盖零售经营、法律咨询与金融投资策略。',
    engage: '正在深耕：商场经营 / 法律咨询 / 金融投资决策工作台',
    color: '#b8341e',
    ink: '#fff8ee',
    proof: [
      { name: '商场经营 Agent', href: '#case-mall-operation-system' },
      { name: '法律 AI 咨询助手', href: '#case-lawyer-ai' },
    ],
  },
  {
    id: 'workbench',
    num: '02',
    label: '个人 AI 工作台 & 开源工具',
    title: '个人 AI 工作台 & 开源工具',
    line: '用 AI 吃掉信息采集、整理、分析里的杂活，把判断和表达留给人，顺手把好用的模块开源出来。',
    engage: '日常自用：内容创作飞轮 / 音视频精读 / 个人 AI 助手矩阵（会议 · 复盘 · 知识 · 投资推送）',
    color: '#2a48c9',
    ink: '#f3f4ff',
    proof: [
      { name: '知识工作台', href: '#case-knowledge-workbench' },
      { name: '开源 Skills', href: '#skills' },
    ],
  },
  {
    id: 'public',
    num: '03',
    label: 'Build in Public · 实战方法论',
    title: 'Build in Public · 实战方法论',
    line: '不讲空概念，每周公开拆解真实项目的做法和踩过的坑——结论好抄，踩过的坑更值钱。',
    engage: '持续输出：公众号周更长文 / 小红书 / 真实录屏',
    color: '#f4c84a',
    ink: '#1b1a17',
    proof: [
      { name: '精选内容', href: '#writing' },
      { name: '全部归档', href: '/writing/' },
    ],
  },
];

// 精选过程演示视频（点击站内弹层直接播放，更多短内容引导去小红书 / 视频号）
export const featuredVideos = [
  {
    id: 'content-pipeline',
    title: '一个人的内容流水线终于跑通了',
    tag: '工作台演示',
    duration: '02:52',
    date: '2026.08',
    summary: '从信息采集、飞书沉淀到多平台输出，完整演示个人内容工作台如何把杂活交给 AI。',
    src: '/media/demo-content-pipeline.mp4',
    poster: '/media/demo-content-pipeline.jpg',
  },
  {
    id: 'codex-pitfalls',
    title: '我和 Codex 合作踩了 3 个坑',
    tag: '实战踩坑',
    duration: '02:56',
    date: '2026.09',
    summary: '真实开发里的 3 个翻车现场与复盘——怎么给 AI 定边界、先看全局，少走弯路。',
    src: '/media/demo-codex-pitfalls.mp4',
    poster: '/media/demo-codex-pitfalls.jpg',
  },
  {
    id: 'build-first',
    title: 'AI 时代：先做出来，再学明白',
    tag: '方法论',
    duration: '04:15',
    date: '2026.10',
    summary: '从 Learn then do 到 Do then learn，讲清楚为什么先做出可运行的结果反而是最快学法。',
    src: '/media/demo-build-first.mp4',
    poster: '/media/demo-build-first.jpg',
  },
];

// 首屏右侧「作品墙」贴纸（桌面端 2-1-2 错落拼贴 + 移动端横向滑动条）
export const workWall = [
  {
    src: '/media/knowledge-workbench-poster.jpg',
    alt: '知识工作台界面',
    cap: '知识工作台',
    href: '#case-knowledge-workbench',
    tags: ['workbench', 'public'],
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
    tags: ['agent'],
    x: 83,
    y: 14,
    w: 14,
    r: -4,
  },
  {
    src: '/media/lawyer-ai-poster.jpg',
    alt: '法律 AI 咨询助手界面',
    cap: 'Lawyer-AI',
    href: '#case-lawyer-ai',
    tags: ['agent'],
    x: 73,
    y: 39,
    w: 14.5,
    r: -2,
  },
  {
    src: '/media/read-anything-poster.jpg',
    alt: 'read-anything 演示',
    cap: 'read-anything',
    href: '#skills',
    tags: ['workbench', 'public'],
    x: 66,
    y: 68,
    w: 13,
    r: 4,
  },
  {
    src: '/media/watch-anything-poster.jpg',
    alt: 'watch-anything 演示',
    cap: 'watch-anything',
    href: '#skills',
    tags: ['workbench', 'public'],
    x: 82,
    y: 71,
    w: 12.5,
    r: -5,
  },
];

// 履历时间轴（去公司名，突出大厂商分 → AI 公司产品负责人 & 500+商场落地 → AI 创业 → 独立 Builder）
export const journey = [
  {
    when: '2016–2019',
    title: '互联网大厂商分 · 看懂生意',
    line: '在头部互联网大厂与咨询机构做商业分析，主笔千万级曝光行业白皮书——先从数据建模里看清生意的底层账。',
  },
  {
    when: '2019–2025',
    title: 'AI 产品负责人 · 从 0→1 到 500+ 商场',
    line: '历任头部 AI 公司产品负责人与大型商业集团 AI 业务负责人：先从 0→1 做出百万级商业化 AI 诊断产品，再把 AI 决策系统规模化嵌入 500+ 商场、10 万+ 商户的日常工作流。',
  },
  {
    when: '2025–2026',
    title: 'AI 创业实战 · 决策多 Agent',
    line: '下场探索运营决策多 Agent 产品化，完整跑通从业务抽象、RAG 策略沉淀到一线执行闭环的 0→1 实战。',
  },
  {
    when: 'NOW',
    title: '独立 AI Builder · Build in Public',
    line: '单干探索期，把 AI 用进自己每天的真实场景——从内容工作台、开源效率工具，到正在打磨的个人投资决策工作台；持续把做产品的过程和踩坑写成周更长文。',
    now: true,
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
    name: '小红书 · 111013749',
    handle: '杰西卡聊AI',
    copy: { value: '111013749', label: '复制小红书号' },
    note: '为你精读海内外一线 AI builder 的一手观察，分享一手实战经验',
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
