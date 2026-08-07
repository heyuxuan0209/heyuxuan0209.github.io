#!/usr/bin/env node
/**
 * 从飞书「发布与复盘」多维表格拉公众号文章列表，合并进 src/data/articles.json
 *
 * 这是「文章从哪来」的唯一真源 —— 你在飞书里登记完一篇公众号长文，
 * 站上就会有；不用再手抄链接。
 *
 *   取「平台 = 公众号」且「链接」非空的行，用它的「平台化标题」和「发布时间」。
 *   封面 / 摘要仍由 fetch-articles.mjs 去公众号抓 og。
 *
 * 配置全部走环境变量，缺任何一项就静默跳过（不影响构建）：
 *   FEISHU_APP_ID / FEISHU_APP_SECRET   应用凭证
 *   FEISHU_WIKI_TOKEN                   知识库节点 token（表格链接 /wiki/ 后面那段）
 *   FEISHU_TABLE_ID                     数据表 id（链接 ?table= 后面那段）
 *
 * 本地：写在仓库根目录的 .env.local（已 gitignore），见 .env.example。
 * CI：仓库 Settings → Secrets and variables → Actions 里配同名 Secret。
 *
 * 这些值刻意不写死在代码里 —— 本仓库是公开的。
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARTICLES = path.join(ROOT, 'src/data/articles.json');
const ENV_LOCAL = path.join(ROOT, '.env.local');

const PLATFORM = '公众号';

const log = (...a) => console.log('[feishu]', ...a);

/** 读 .env.local 补进 process.env（已存在的环境变量优先，CI 里就是 Secret 说了算） */
async function loadEnvLocal() {
  try {
    for (const line of (await fs.readFile(ENV_LOCAL, 'utf8')).split('\n')) {
      if (!line.includes('=') || line.trim().startsWith('#')) continue;
      const i = line.indexOf('=');
      const k = line.slice(0, i).trim();
      if (!process.env[k]) process.env[k] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    }
  } catch {
    /* 没有 .env.local 就只用环境变量 */
  }
}

async function config() {
  await loadEnvLocal();
  const { FEISHU_APP_ID, FEISHU_APP_SECRET, FEISHU_WIKI_TOKEN, FEISHU_TABLE_ID } = process.env;
  const missing = Object.entries({
    FEISHU_APP_ID,
    FEISHU_APP_SECRET,
    FEISHU_WIKI_TOKEN,
    FEISHU_TABLE_ID,
  })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) {
    log(`缺少配置 ${missing.join(' / ')}，跳过（站上仍用 articles.json 里已有的内容）`);
    return null;
  }
  return {
    id: FEISHU_APP_ID,
    secret: FEISHU_APP_SECRET,
    wikiToken: FEISHU_WIKI_TOKEN,
    tableId: FEISHU_TABLE_ID,
    base: process.env.FEISHU_BASE || 'https://open.feishu.cn',
  };
}

// 发布时间是毫秒时间戳，按北京时间取日期，别用 UTC 切片（会差一天）
const cnDate = (ms) =>
  ms ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date(ms)) : '';

async function main() {
  const cfg = await config();
  if (!cfg) return;

  const BASE = cfg.base.replace(/\/$/, '');
  // 出错时要说清是哪一步、以及各配置项的长度（长度能暴露"值被写成 '-' / 带了引号 / 空"
  // 这类问题，又不会泄露凭证本身 —— CI 里排查全靠它）
  const shape = () =>
    `app_id:${cfg.id.length} secret:${cfg.secret.length} wiki:${cfg.wikiToken.length} table:${cfg.tableId.length}`;

  const call = async (step, url, init) => {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(20000) });
    const json = await res.json();
    if (json.code !== 0) {
      throw new Error(`${step} 失败 —— 飞书 API ${json.code}: ${json.msg}｜配置长度 ${shape()}`);
    }
    return json;
  };
  // 鉴权接口把 token 放在响应顶层，其余接口的数据在 data 里
  const api = async (step, url, init) => (await call(step, url, init)).data;

  const auth = await call('① 鉴权', `${BASE}/open-apis/auth/v3/tenant_access_token/internal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ app_id: cfg.id, app_secret: cfg.secret }),
  });
  const H = { Authorization: `Bearer ${auth.tenant_access_token}` };

  // wiki 节点 → 多维表格 app_token
  const node = await api(
    '② 读知识库节点',
    `${BASE}/open-apis/wiki/v2/spaces/get_node?token=${cfg.wikiToken}&obj_type=wiki`,
    { headers: H }
  );
  const appToken = node.node.obj_token;

  const items = [];
  let pageToken = '';
  do {
    const data = await api(
      '③ 读表格记录',
      `${BASE}/open-apis/bitable/v1/apps/${appToken}/tables/${cfg.tableId}/records?page_size=200${
        pageToken ? `&page_token=${pageToken}` : ''
      }`,
      { headers: H }
    );
    items.push(...(data.items || []));
    pageToken = data.has_more ? data.page_token : '';
  } while (pageToken);

  const rows = items
    .map((it) => it.fields)
    .filter((f) => f['平台'] === PLATFORM && f['链接']?.link)
    .map((f) => ({
      url: f['链接'].link.trim(),
      title: (f['平台化标题'] || f['链接'].text || '').trim(),
      date: cnDate(f['发布时间']),
    }))
    .filter((r) => r.url && r.title)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (!rows.length) return log('表里没有「平台 = 公众号」且带链接的行，保持原样');

  // 合并策略：飞书是真源，覆盖 title / date；已有条目里手动加的 summary / cover 保留。
  // 不在飞书表里、但已经写在 articles.json 里的条目也保留（比如手填的占位条目）。
  let existing = [];
  try {
    existing = JSON.parse(await fs.readFile(ARTICLES, 'utf8'));
  } catch {
    /* 首次运行 */
  }
  const byUrl = new Map(existing.filter((a) => a.url).map((a) => [a.url, a]));

  // 写成 titleHint / dateHint 而不是 title / date：飞书记的是「计划标题」，
  // 公众号页面上的 og:title 才是真正发出去的标题，抓到就以它为准。
  // 想强行指定，在 articles.json 里手写 title / date（硬覆盖，同步不会动）。
  let added = 0;
  const merged = rows.map((r) => {
    const old = byUrl.get(r.url);
    if (!old) added++;
    return { ...old, url: r.url, titleHint: r.title, dateHint: r.date };
  });

  const orphans = existing.filter((a) => !a.url || !rows.some((r) => r.url === a.url));
  const key = (a) => a.date || a.dateHint || '';
  const out = [...merged, ...orphans].sort((a, b) => key(b).localeCompare(key(a)));

  await fs.writeFile(ARTICLES, JSON.stringify(out, null, 2) + '\n');
  log(`飞书同步完成：${rows.length} 篇公众号长文（新增 ${added}），另保留 ${orphans.length} 条本地条目`);
}

main().catch((e) => {
  console.error('[feishu] 同步失败（已跳过，不影响构建）：', e.message);
});
