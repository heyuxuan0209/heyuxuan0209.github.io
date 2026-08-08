#!/usr/bin/env node
/**
 * 拉取 GitHub 仓库实时数据（star / fork / 最近更新时间）
 *
 * 用法：npm run sync:github（build 前会自动跑）
 *
 * 产物：src/data/github.generated.json —— 需要提交进仓库，
 * 这样 API 限流或断网时页面仍有上一次的数字，不会掉回 0。
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects.js';
import { skills } from '../src/data/skills.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/github.generated.json');
const USER = 'heyuxuan0209';

const log = (...a) => console.log('[github]', ...a);

// 从 projects.js / skills.js 里的 repo 链接反推出 owner/name。
// skills 用 starRepo ?? repo —— deep-clean 的 repo 指向子目录，取 star 得回到仓库根。
const wanted = new Map();
const sources = [
  ...projects.map((p) => [p.slug, p.links?.repo]),
  ...skills.map((s) => [s.slug, s.starRepo ?? s.repo]),
];
for (const [slug, url] of sources) {
  const m = (url || '').match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (m) wanted.set(`${m[1]}/${m[2]}`.toLowerCase(), slug);
}

async function main() {
  let prev = {};
  try {
    prev = JSON.parse(await fs.readFile(OUT, 'utf8'));
  } catch {
    /* 首次运行 */
  }

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': `${USER}-site`,
  };
  // CI 里带上 token 可以把限流从 60/h 提到 5000/h
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const repos = {};
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner`, {
      headers,
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json();

    for (const r of list) {
      const key = r.full_name.toLowerCase();
      if (!wanted.has(key)) continue;
      repos[wanted.get(key)] = {
        fullName: r.full_name,
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at?.slice(0, 10) ?? '',
      };
    }

    const missing = [...wanted.values()].filter((slug) => !repos[slug]);
    if (missing.length) log(`⚠︎ 这些项目没在 API 结果里（私有仓库？改过名？）：${missing.join(', ')}`);
  } catch (e) {
    log(`⚠︎ 拉取失败，沿用上一次的数据：${e.message}`);
    if (!prev.repos) return log('且没有历史数据，页面会隐藏 star 数');
    return;
  }

  const totalStars = Object.values(repos).reduce((n, r) => n + r.stars, 0);
  const data = {
    // 注意：不写 fetchedAt 时间戳，避免每次构建都产生无意义的 git diff
    totalStars,
    repos,
  };

  await fs.writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  log(`完成：${Object.keys(repos).length} 个仓库，合计 ${totalStars} ★`);
}

main().catch((e) => {
  console.error('[github] 同步脚本异常（已跳过，不影响构建）：', e);
});
