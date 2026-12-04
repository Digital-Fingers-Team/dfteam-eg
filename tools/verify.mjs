#!/usr/bin/env node
// Checks the generated site. No dependencies.
//   node tools/verify.mjs              internal checks
//   node tools/verify.mjs --external   also request every external link once
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = readFileSync(join(ROOT, 'tools/generated.txt'), 'utf8').split('\n').filter((f) => f.endsWith('.html'));
const problems = [];
const external = new Map(); // url -> first page
const idsByPage = new Map();

const toFile = (urlPath) => {
  const p = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (p.endsWith('/')) return join(ROOT, p, 'index.html');
  return join(ROOT, p);
};
const pageUrl = (file) => '/' + file.replace(/index\.html$/, '');
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

for (const file of files) {
  const html = readFileSync(join(ROOT, file), 'utf8');
  const where = pageUrl(file);
  const redirect = html.includes('http-equiv="refresh"');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  idsByPage.set(where, new Set(ids));
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) problems.push(`${where}: duplicate id(s) ${[...new Set(dup)].join(', ')}`);
  if (redirect) continue;

  if (!/<html lang="(ar-EG|en)" dir="(rtl|ltr)">/.test(html)) problems.push(`${where}: missing lang/dir on <html>`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  if (title.length < 10 || title.length > 120) problems.push(`${where}: title length ${title.length}`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (desc.length < 50 || desc.length > 320) problems.push(`${where}: description length ${desc.length}`);
  if (!file.startsWith('404') && !html.includes('<link rel="canonical"')) problems.push(`${where}: no canonical`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== (file === '404.html' ? 2 : 1)) problems.push(`${where}: ${h1} <h1> elements`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${where}: invalid JSON-LD`); }
  }

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (attr(tag, 'alt') === undefined) problems.push(`${where}: <img> without alt`);
    if (!attr(tag, 'width') || !attr(tag, 'height')) problems.push(`${where}: <img> without width/height`);
    const srcs = [attr(tag, 'src'), ...(attr(tag, 'srcset') ?? '').split(',').map((s) => s.trim().split(' ')[0])].filter(Boolean);
    for (const s of srcs) if (!existsSync(toFile(s))) problems.push(`${where}: missing image ${s}`);
  }
  for (const m of html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="(\/[^"]+)"/g)) {
    if (!existsSync(toFile(m[1]))) problems.push(`${where}: missing asset ${m[1]}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const h = m[1].replaceAll('&amp;', '&');
    if (h.startsWith('mailto:') || h.startsWith('tel:')) continue;
    if (/^https?:\/\//.test(h)) { if (!external.has(h)) external.set(h, where); continue; }
    if (h.startsWith('#')) { if (!ids.includes(h.slice(1))) problems.push(`${where}: missing anchor ${h}`); continue; }
    if (!h.startsWith('/')) { problems.push(`${where}: relative link ${h}`); continue; }
    if (!existsSync(toFile(h))) problems.push(`${where}: broken link ${h}`);
  }
}

// Anchors that point into other pages (e.g. /team/#baraa-saad)
for (const file of files) {
  const html = readFileSync(join(ROOT, file), 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#?]*)#([^"]+)"/g)) {
    const ids = idsByPage.get(m[1]);
    if (ids && !ids.has(m[2])) problems.push(`${pageUrl(file)}: anchor #${m[2]} not found on ${m[1]}`);
  }
}

if (process.argv.includes('--external')) {
  const results = await Promise.all(
    [...external.keys()].map(async (url) => {
      try {
        const res = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'dfteam-eg.com link check' } });
        return [url, res.status];
      } catch (e) {
        return [url, e.name];
      }
    }),
  );
  for (const [url, s] of results) {
    const ok = typeof s === 'number' && s < 400;
    // Facebook and Instagram refuse automated requests; report them without failing.
    if (!ok && /facebook\.com|instagram\.com/.test(url)) console.log(`  (not checkable automatically) ${url} → ${s}`);
    else if (!ok) problems.push(`external ${url} → ${s} (first used on ${external.get(url)})`);
  }
  console.log(`checked ${external.size} external links`);
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ ${files.length} HTML files verified`);
