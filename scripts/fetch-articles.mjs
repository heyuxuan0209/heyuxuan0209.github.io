#!/usr/bin/env node
/**
 * 公众号文章「半自动同步」
 *
 * 用法：
 *   1. 把文章链接追加到 src/data/articles.json（最简形式：{ "url": "https://mp.weixin.qq.com/s/xxx" }）
 *   2. npm run sync        —— 抓 og 标题 / 封面 / 摘要，封面下载到 public/covers/
 *   3. npm run build       —— build 前会自动跑一次 sync（prebuild）
 *
 * 设计原则：
 *   - 永不让 build 失败：抓取失败就退回 articles.json 里的手填字段。
 *   - 有缓存：已经抓过且封面文件还在的条目直接跳过（FORCE_REFETCH=1 可强制重抓）。
 *   - 产物 src/data/articles.generated.json 与 public/covers/ 都要提交到 git，
 *     这样 CI 里即使抓不动微信（IP 被限）也能构建出完整页面。
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src/data/articles.json');
const OUT = path.join(ROOT, 'src/data/articles.generated.json');
const COVER_DIR = path.join(ROOT, 'public/covers');
const COVER_URL_BASE = '/covers';
const FORCE = process.env.FORCE_REFETCH === '1';
const TIMEOUT_MS = 15000;

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const log = (...a) => console.log('[articles]', ...a);

/* ---------- 工具 ---------- */

const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);

const decodeEntities = (s = '') =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .trim();

function meta(html, prop) {
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${prop}["'][^>]+content=["']([^"']*)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+property=["']${prop}["']`, 'i'),
    new RegExp(`<meta[^>]+name=["']${prop}["'][^>]+content=["']([^"']*)["']`, 'i'),
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) return decodeEntities(m[1]);
  }
  return '';
}

/** 微信页面里的 JS 变量，比 og 标签更稳 */
function jsVar(html, name) {
  const m = html.match(new RegExp(`var\\s+${name}\\s*=\\s*["']([^"']*)["']`));
  return m ? decodeEntities(m[1]) : '';
}

async function get(url, asBuffer = false) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': UA,
        Accept: asBuffer ? 'image/*,*/*' : 'text/html,application/xhtml+xml',
        'Accept-Language': 'zh-CN,zh;q=0.9',
        // mmbiz 图片有防盗链，带上 Referer 才给
        ...(asBuffer ? { Referer: 'https://mp.weixin.qq.com/' } : {}),
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return asBuffer ? Buffer.from(await res.arrayBuffer()) : await res.text();
  } finally {
    clearTimeout(t);
  }
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/** 下载封面到 public/covers/，返回站内路径；失败返回 '' */
async function saveCover(imgUrl, key) {
  if (!imgUrl) return '';
  try {
    const buf = await get(imgUrl, true);
    if (!buf || buf.length < 1024) throw new Error('图片过小，可能是占位图');
    let ext = 'jpg';
    if (buf.slice(0, 8).toString('hex').startsWith('89504e47')) ext = 'png';
    else if (buf.slice(0, 4).toString() === 'RIFF') ext = 'webp';

    let out = buf;
    // 有 sharp 就压一下（公众号头图常常是 2MB+）
    try {
      const { default: sharp } = await import('sharp');
      out = await sharp(buf).resize(1000, 1000, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82 }).toBuffer();
      ext = 'jpg';
    } catch {
      /* 没装 sharp 就存原图 */
    }
    const file = `${key}.${ext}`;
    await fs.mkdir(COVER_DIR, { recursive: true });
    await fs.writeFile(path.join(COVER_DIR, file), out);
    return `${COVER_URL_BASE}/${file}`;
  } catch (e) {
    log(`  ⚠︎ 封面下载失败：${e.message}`);
    return '';
  }
}

/* ---------- 主流程 ---------- */

async function main() {
  let list;
  try {
    list = JSON.parse(await fs.readFile(SRC, 'utf8'));
  } catch (e) {
    log(`读不到 ${path.relative(ROOT, SRC)}：${e.message}`);
    return;
  }
  if (!Array.isArray(list)) return log('articles.json 必须是数组');

  let prev = [];
  try {
    prev = JSON.parse(await fs.readFile(OUT, 'utf8'));
  } catch {
    /* 首次运行 */
  }
  const cache = new Map(prev.filter((a) => a.url).map((a) => [a.url, a]));

  const out = [];
  let fetched = 0;
  let cached = 0;
  let manual = 0;

  for (const item of list) {
    const url = (item.url || '').trim();

    // 还没有链接的条目：保留手填信息，前端渲染成「去公众号读」卡片
    if (!url) {
      manual++;
      out.push({
        url: '',
        title: item.title || item.titleHint || '未命名',
        date: item.date || item.dateHint || '',
        summary: item.summary || '',
        cover: item.cover || '',
        pending: true,
      });
      continue;
    }

    const key = hash(url);
    const hit = cache.get(url);
    const coverOk = hit?.cover ? await exists(path.join(ROOT, 'public', hit.cover.replace(/^\//, ''))) : false;

    if (!FORCE && hit?.title && (coverOk || !hit.cover)) {
      cached++;
      out.push({ ...hit, ...stripEmpty(item), url });
      continue;
    }

    log(`抓取 ${url}`);
    let scraped = {};
    try {
      const html = await get(url);
      if (/环境异常|去验证|该内容已被发布者删除|参数错误/.test(html) && !meta(html, 'og:title')) {
        throw new Error('微信返回校验页 / 内容不可用');
      }
      const title = meta(html, 'og:title') || jsVar(html, 'msg_title') || '';
      const summary = meta(html, 'og:description') || jsVar(html, 'msg_desc') || '';
      const img = meta(html, 'og:image') || jsVar(html, 'msg_cdn_url') || '';
      const ts = html.match(/var\s+(?:ct|createTime)\s*=\s*["']?(\d{10})["']?/);
      const date = ts ? new Date(Number(ts[1]) * 1000).toISOString().slice(0, 10) : '';
      const cover = await saveCover(img, key);
      scraped = { title, summary, date, cover };
      fetched++;
      log(`  ✓ ${title || '(无标题)'}`);
    } catch (e) {
      log(`  ⚠︎ 抓取失败，退回手填字段：${e.message}`);
      scraped = hit || {};
    }

    // 优先级：手填硬覆盖(title/date) > 本次抓取 > 上次缓存 > 飞书带来的 hint
    // 也就是说：公众号页面上的真实标题和真实发布时间说了算，飞书里记的只是兜底。
    out.push({
      url,
      title: item.title || scraped.title || hit?.title || item.titleHint || '未命名',
      date: item.date || scraped.date || hit?.date || item.dateHint || '',
      summary: item.summary || scraped.summary || hit?.summary || '',
      cover: item.cover || scraped.cover || hit?.cover || '',
      pending: false,
    });
  }

  out.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  await fs.writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
  log(`完成：${out.length} 篇（新抓 ${fetched} · 缓存 ${cached} · 待补链接 ${manual}）`);
}

function stripEmpty(o) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null));
}

main().catch((e) => {
  // 任何意外都不阻塞 build
  console.error('[articles] 同步脚本异常（已跳过，不影响构建）：', e);
});
