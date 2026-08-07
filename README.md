# heyuxuan0209.github.io

杰西卡的个人站 / 作品集主页 —— Astro 静态站，部署在 GitHub Pages。

线上地址：<https://heyuxuan0209.github.io>

---

## 快速开始

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 产物在 dist/（build 前会自动同步一次公众号文章）
npm run preview    # 本地预览构建产物
```

---

## 日常要改的三个文件

| 想改什么 | 改哪里 |
| --- | --- |
| 名字、slogan、简介、二维码/社交账号 | `src/data/site.js` |
| 作品集卡片（新增 / 删除 / 改文案 / 加 demo 链接） | `src/data/projects.js` |
| 写作板块的文章列表 | `src/data/articles.json` |

其他：全站样式在 `src/styles/global.css`，各板块组件在 `src/components/`。

### Hero 里那四个数字：三个自动、一个手填

| 数字 | 来源 |
| --- | --- |
| 公开项目 | `projects.js` 的条目数 —— 加一个作品自动 +1 |
| GitHub Star | build 时调 GitHub API 实时求和（只统计 `projects.js` 里列出的仓库） |
| 在线 Demo | `projects.js` 里带 `links.demo` 的条目数 |
| 周更 | 手填，在 `site.js` 的 `cadence` |

作品卡右上角的 `★ N` 也是同一份实时数据。

Star 数除了每次 push 会刷新，还配了**每天早 6 点自动重建**（`.github/workflows/deploy.yml` 的 `schedule`），
所以就算你一个月不 push，数字也不会停在旧值上。

### 新增一个作品

往 `src/data/projects.js` 数组里加一项即可：

```js
{
  slug: 'my-project',
  name: 'My Project',
  zh: '中文副标题',
  tagline: '一句话说清它是什么',
  description: '两三句展开：解决什么问题、怎么解决的。',
  highlights: ['亮点一', '亮点二'],
  tags: ['标签', '标签'],
  links: {
    demo: 'https://...',      // 有在线 demo 才写，没有就删掉这行
    repo: 'https://github.com/...',
  },
}
```

`featured: true` 的作品会占满一整行（旗舰位），目前是 knowledge-workbench。

---

## 公众号文章同步

**真源是飞书「发布与复盘」多维表格** —— 你在那儿登记完一篇公众号长文，站上就会有，不用手抄链接。

链路：

```
飞书多维表格（平台=公众号 且 链接非空）
      ↓  scripts/fetch-feishu.mjs      拿链接 + 计划标题 + 发布日期
   articles.json
      ↓  scripts/fetch-articles.mjs    去公众号抓真实标题 / 封面 / 摘要 / 发布时间
   articles.generated.json + public/covers/
      ↓  Writing.astro
   卡片（点击直达 mp.weixin.qq.com 那篇文章）
```

一条命令跑完整条链路：

```bash
npm run sync
```

跑完提交（`articles.json` / `articles.generated.json` / `public/covers/` 都要提交），push 后 1–2 分钟上线。

### 已经是全自动了 ✅

仓库里配好了这四个 Secret（用的是「个人站文章同步」这个**只读专用飞书应用**，
权限只有「读知识空间 + 读多维表格」，不是 knowledge-workbench 那把全权限主应用）：

`FEISHU_APP_ID` · `FEISHU_APP_SECRET` · `FEISHU_WIKI_TOKEN` · `FEISHU_TABLE_ID`

所以现在的日常是：

> **你在飞书表里登记一篇新公众号文章 → 第二天早 6 点站上自动出现（含封面）→ 早 6:30 GitHub 主页也跟着更新。你什么都不用做。**

已实测：GitHub 的 runner 能正常访问 mp.weixin.qq.com，标题 / 封面 / 摘要都抓得到。

**想立刻上线不想等到早 6 点**：去 Actions → Deploy to GitHub Pages → Run workflow。
那里还有个「强制重抓」勾选框，需要刷新已有文章的标题 / 封面时勾上。

### 手动加一篇（不走飞书）

### 手动加一篇（不走飞书）

```bash
npm run add -- https://mp.weixin.qq.com/s/xxxxxxxx
```

### 几个约定

- **标题以公众号页面上的为准**。飞书表里的「平台化标题」写进 `titleHint`，只在抓不到时兜底 ——
  所以像「10 倍的个体，1.2 倍的组织」这种发布时改过标题的，站上显示的是真正发出去的
  「你效率提升 10 倍，你们公司为什么没有？」。日期同理（`dateHint`）。
- **想强行指定**：在 `articles.json` 里手写 `title` / `summary` / `cover` / `date`，
  这四个是硬覆盖，优先级最高，飞书同步不会动它们。
- **只想手填也行**：不给 `url`，只写 `title` + `dateHint`，卡片照样出现，点击跳到「关注我」引导去公众号看。
- **重新抓一遍**：`npm run sync:force`。
- **抓失败不会让构建挂掉**：微信偶尔返回校验页，脚本会退回上一次的缓存或手填字段。也正因为如此，`articles.generated.json` 必须提交进仓库 —— GitHub Actions 的 IP 大概率抓不动微信，靠它兜底。

---

## 部署

已配好 GitHub Actions（`.github/workflows/deploy.yml`）：push 到 `main` 就自动构建并发布。

**首次启用**（在 GitHub 网页上做一次）：

`Settings` → `Pages` → `Build and deployment` → `Source` 选 **GitHub Actions**。

之后每次 `git push` 即可，约 1–2 分钟上线。

### 以后绑自有域名

1. `public/` 下新建 `CNAME` 文件，内容就是域名，例如 `jessica.ai`
2. `astro.config.mjs` 里把 `site` 改成 `https://你的域名`
3. 域名服务商处加解析：
   - 顶级域名 → 4 条 A 记录指向 `185.199.108.153` / `185.199.109.153` / `185.199.110.153` / `185.199.111.153`
   - 子域名（如 `www`）→ CNAME 指向 `heyuxuan0209.github.io`
4. GitHub `Settings` → `Pages` → `Custom domain` 填域名，勾上 `Enforce HTTPS`

---

## 静态资源

| 路径 | 说明 |
| --- | --- |
| `public/media/hero-demo.mp4` | 首屏演示视频（源片来自 `video-sample-01/`，已压到 2.7 MB） |
| `public/media/hero-poster.jpg` | 视频封面帧 |
| `public/qr/*.jpg` | 四个平台二维码（源图来自 `knowledge-workbench/assets/`，已裁到码本身） |
| `public/covers/` | 公众号文章封面，由同步脚本自动下载 |
| `public/og.png` | 社交分享卡片图，改文案后跑 `node scripts/gen-og.mjs` 重新生成 |
| `public/favicon.svg` | 站点图标 |

---

## 技术栈

Astro 7（静态输出）· 零 UI 框架 · 手写 CSS · 无 webfont。
整站一个 HTML，首屏除视频外基本无阻塞资源。
