# 给接手这个仓库的 agent

杰西卡的个人站（Astro 静态站 → GitHub Pages）。日常改动看 `README.md` 就够，
这份文件只记**踩过的坑**和**不看会做错的约定** —— 这些在代码里看不出来。

## 最常见的两件事

**加一个作品** → 改 `src/data/projects.js`，往数组里加一项。不用改组件，
卡片数量、Hero 里的「公开项目 / 在线 Demo」计数、star 徽章都会自动跟上。

**绑自有域名** → `public/CNAME` 写域名 + `astro.config.mjs` 的 `site` 改成新域名，
再去 GitHub `Settings → Pages → Custom domain` 填一遍并勾 Enforce HTTPS。
DNS 记录见 README。**别忘了 `site` 那行**，漏了会导致 og:image / canonical 指向旧域名。

## 坑（都是真踩过的）

**1. `gh secret set --body -` 会把值写成字面量 `-`**
用文件重定向：`gh secret set NAME --repo OWNER/REPO < file`。
症状是本地跑得通、CI 报飞书 `10003 invalid param`，很难查。
`scripts/fetch-feishu.mjs` 里那个「哪一步失败 + 各配置项字符长度」的报错就是为此加的，别删。

**2. 推 `.github/workflows/` 需要 token 有 `workflow` scope**
被拒了就让用户跑 `gh auth refresh -h github.com -s workflow`（交互式，要浏览器授权，
你自己跑不了，得让用户操作）。

**3. Pages 必须是 Actions 模式，不是分支模式**
`gh api repos/OWNER/REPO/pages` 看 `build_type`，应该是 `workflow` 不是 `legacy`。
是 legacy 的话：`gh api -X PUT repos/OWNER/REPO/pages -f build_type=workflow`。

**4. headless Chrome 截图的最小视口宽度是 500px**
想验证 390px 的手机布局，`--window-size=390` 只会给你一张裁剪图，不是真实布局。
办法：写个 `<iframe width="390">` 的本地 html，在 500px 视口里截它。

**5. 公众号头图是 2.35:1**
`.post-cover` 的 aspect-ratio 别改成 16:9，会把标题两头裁掉。

## 不看会做错的约定

**文章的真源是飞书表，不是 `articles.json`。**
`articles.json` 由 `scripts/fetch-feishu.mjs` 覆写，手动往里加条目会在下次同步时被重排。
要固定某篇的标题/日期，写 `title` / `date`（硬覆盖）；
`titleHint` / `dateHint` 是飞书带来的兜底值，会被公众号页面上的真实值覆盖。

**这几个生成物必须提交进 git**，别加进 `.gitignore`：
`src/data/articles.generated.json`、`src/data/github.generated.json`、`public/covers/`。
它们是 CI 抓取失败时的兜底，删了会导致某次网络抖动就让页面内容塌掉。

**同步脚本永远不能让构建失败。**
三个 `scripts/fetch-*.mjs` 都用 try/catch 兜住并退回缓存 —— 保持这个性质。

**飞书凭证不在仓库里。**
本地看 `.env.local`（已 gitignore，`.env.example` 是模板），CI 走 Actions Secrets。
用的是只读专用应用（只有读知识空间 + 读多维表格），不是 knowledge-workbench 那把全权限主应用 ——
别为了省事换回去。

## 相关仓库

`heyuxuan0209/heyuxuan0209` 是 GitHub 个人主页的 profile README。
它每天 6:30 从**本仓库**的 `src/data/articles.generated.json` 拉最新 5 篇文章，
所以改这个文件的结构时，记得那边的 `.github/scripts/update_readme.py` 也要跟着改。

### ⚠️ 已知未解决：那个 README 不在个人主页上显示

2026-08-07 查证：github.com/heyuxuan0209 的 HTML 里没有 `profile-readme` 区块，
但**所有配置都是对的** —— 仓库名与 login 字节级一致、public、非 fork、
默认分支 `main`、`README.md` 在根目录 5.7KB、仓库页面本身渲染正常。
对照 zarazhangrui 同样配置就有这个区块。判断是 GitHub 侧没建立特殊仓库关联。

**别再重复试这些**（都试过，无效）：
- 往仓库推新提交
- 带缓存绕过参数重新抓页面
- 把仓库改名再改回来

**没试的**：改可见性 public → private → public。用户否决了 ——
GitHub 弹窗明确说会移除失去访问权用户的 star，为这个牺牲 star 不划算。

**下一步该做的是提 GitHub 工单**（https://support.github.com/），让他们后台重建索引。
在那之前，README 内容照常自动更新，只是访客得点进仓库才看得到；
用户 bio 里已经挂了个人站链接，那才是主要落点。
