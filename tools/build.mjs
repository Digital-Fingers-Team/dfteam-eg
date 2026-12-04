#!/usr/bin/env node
// DF Team site generator. No dependencies: needs only Node.js 20+.
//
//   node tools/build.mjs          validate data/ and write every page
//   node tools/build.mjs --check  validate only, write nothing
//
// Content lives in data/*.mjs. This script turns it into plain HTML files that GitHub Pages
// serves as they are. Generated files are listed in tools/generated.txt and are replaced on
// every run; never edit them by hand (edit data/ or this file instead).

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { activities } from '../data/activities.mjs';
import { pages } from '../data/pages.mjs';
import { people } from '../data/people.mjs';
import { projects } from '../data/projects.mjs';
import { research } from '../data/research.mjs';
import { site } from '../data/site.mjs';
import { ui } from '../data/ui.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK_ONLY = process.argv.includes('--check');
const LANGS = ['ar', 'en'];
const HTML_LANG = { ar: 'ar-EG', en: 'en' };
const OG_LOCALE = { ar: 'ar_EG', en: 'en_US' };

// ---------------------------------------------------------------- helpers
const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const t = (v, lang) => (v == null ? '' : typeof v === 'string' ? v : v[lang]);
const T = (v, lang) => esc(t(v, lang));
const href = (lang, path = '/') => (lang === 'ar' ? path : `/en${path}`);
const abs = (path) => site.url + path;
const other = (lang) => (lang === 'ar' ? 'en' : 'ar');
const year = (d) => new Date(d).getUTCFullYear();
const fmt = {
  day: {
    ar: new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn', timeZone: 'UTC' }),
    en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  },
  month: {
    ar: new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric', numberingSystem: 'latn', timeZone: 'UTC' }),
    en: new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  },
};
const date = (d, lang, p = 'day') => fmt[p][lang].format(new Date(d));
const fileHash = (rel) => createHash('sha256').update(readFileSync(join(ROOT, rel))).digest('hex').slice(0, 10);
const exists = (rel) => existsSync(join(ROOT, rel));
const list = (items, lang) => {
  const xs = items.filter(Boolean);
  if (xs.length < 2) return xs.join('');
  const and = lang === 'ar' ? ' و' : ' and ';
  return xs.length === 2 ? xs.join(and) : `${xs.slice(0, -1).join(lang === 'ar' ? '، ' : ', ')}${lang === 'ar' ? '، و' : ', and '}${xs.at(-1)}`;
};
const arrow = '<span class="flip" aria-hidden="true">→</span>';

// ---------------------------------------------------------------- validation
const errors = [];
const warn = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
const L = (v, where) => need(v && typeof v.ar === 'string' && v.ar && typeof v.en === 'string' && v.en, `${where}: needs {ar, en} text`);

const peopleById = new Map(people.map((p) => [p.id, p]));
const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
const researchBySlug = new Map(research.map((r) => [r.slug, r]));
need(peopleById.size === people.length, 'people: duplicate id');
need(projectBySlug.size === projects.length, 'projects: duplicate slug');
need(researchBySlug.size === research.length, 'research: duplicate slug');

const slugOk = (s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
const urlOk = (u) => /^https:\/\/[^\s]+$/.test(u);
const checkContributors = (arr, where) => {
  for (const c of arr) {
    if (typeof c === 'string') need(peopleById.has(c), `${where}: unknown person "${c}"`);
    else L(c?.name, `${where} contributor`);
  }
};

for (const p of people) {
  need(slugOk(p.id), `person ${p.id}: id must be kebab-case`);
  L(p.name, `person ${p.id} name`);
  L(p.role, `person ${p.id} role`);
  need(['supervision', 'leadership', 'member'].includes(p.group), `person ${p.id}: bad group`);
  if (p.photo) need(exists(`assets/img/team/${p.id}-320.webp`), `person ${p.id}: missing assets/img/team/${p.id}-320.webp`);
}
for (const p of projects) {
  const w = `project ${p.slug}`;
  need(slugOk(p.slug), `${w}: slug must be kebab-case`);
  for (const k of ['tagline', 'summary', 'problem', 'solution']) L(p[k], `${w} ${k}`);
  for (const k of ['architecture', 'evaluation', 'recognition']) if (p[k]) L(p[k], `${w} ${k}`);
  need(ui.domain[p.domain], `${w}: unknown domain "${p.domain}"`);
  need(ui.status[p.status], `${w}: unknown status "${p.status}"`);
  need(Array.isArray(p.features) && p.features.length, `${w}: needs features`);
  p.features?.forEach((f, i) => L(f, `${w} feature ${i}`));
  need(Array.isArray(p.stack) && p.stack.length, `${w}: needs stack`);
  need(urlOk(p.repo), `${w}: repo must be an https URL`);
  if (p.demo) need(urlOk(p.demo), `${w}: demo must be an https URL`);
  need(p.status !== 'live' || p.demo, `${w}: status "live" needs a demo URL`);
  need(['readme', 'none'].includes(p.docs), `${w}: docs must be readme|none`);
  checkContributors(p.contributors ?? [], w);
  for (const r of p.research ?? []) need(researchBySlug.has(r), `${w}: unknown research "${r}"`);
  if (p.screenshot) need(exists(`assets/img/projects/${p.slug}-1600.webp`), `${w}: missing assets/img/projects/${p.slug}-1600.webp`);
}
for (const r of research) {
  const w = `research ${r.slug}`;
  need(slugOk(r.slug), `${w}: slug must be kebab-case`);
  for (const k of ['field', 'statusNote', 'abstract', 'problem', 'methodology', 'limitations']) L(r[k], `${w} ${k}`);
  need(ui.researchKind[r.kind], `${w}: unknown kind`);
  need(!Number.isNaN(Date.parse(r.date)), `${w}: bad date`);
  r.objectives.forEach((o, i) => L(o, `${w} objective ${i}`));
  r.findings.forEach((o, i) => L(o, `${w} finding ${i}`));
  need(r.pdf.startsWith('/papers/') && exists(r.pdf.slice(1)), `${w}: PDF ${r.pdf} not found`);
  checkContributors(r.authors ?? [], w);
  if (r.project) need(projectBySlug.has(r.project), `${w}: unknown project "${r.project}"`);
  if (r.repo) need(urlOk(r.repo), `${w}: repo must be an https URL`);
}
for (const a of activities) {
  const w = `activity ${a.id}`;
  need(slugOk(a.id), `${w}: id must be kebab-case`);
  need(!Number.isNaN(Date.parse(a.date)), `${w}: bad date`);
  need(ui.activityKind[a.kind], `${w}: unknown kind`);
  L(a.title, `${w} title`);
  L(a.summary, `${w} summary`);
  if (a.photo) need(exists(`assets/img/activities/${a.id}-960.webp`), `${w}: missing assets/img/activities/${a.id}-960.webp`);
}
for (const f of ['assets/css/site.css', 'assets/js/site.js', 'assets/img/brand/og.jpg', 'assets/img/brand/df-badge-480.webp']) {
  need(exists(f), `missing ${f}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in data/:\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
if (CHECK_ONLY) {
  console.log(`✓ data is valid: ${projects.length} projects, ${research.length} papers, ${people.length} people, ${activities.length} activities`);
  process.exit(0);
}

// ---------------------------------------------------------------- derived data
const sortedProjects = [...projects].sort((a, b) => projects.indexOf(a) - projects.indexOf(b));
const sortedResearch = [...research].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
const sortedActivities = [...activities].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
const members = people.filter((p) => p.group !== 'supervision');

/** Work each person is credited on, for cross-links from the team page. */
const creditsFor = (id) => [
  ...projects.filter((p) => (p.contributors ?? []).includes(id)).map((p) => ({ kind: 'projects', slug: p.slug, name: p.name })),
  ...research.filter((r) => (r.authors ?? []).includes(id)).map((r) => ({ kind: 'research', slug: r.slug, name: r.short })),
];

const personName = (c, lang, link = true) => {
  if (typeof c !== 'string') return T(c.name, lang);
  const p = peopleById.get(c);
  return link ? `<a href="${href(lang, '/team/')}#${p.id}">${T(p.name, lang)}</a>` : T(p.name, lang);
};
const personPlain = (c, lang) => (typeof c === 'string' ? t(peopleById.get(c).name, lang) : t(c.name, lang));

const ASSET_V = { css: fileHash('assets/css/site.css'), js: fileHash('assets/js/site.js') };

// ---------------------------------------------------------------- shared markup
let monoId = 0;
/** DF letters from the team emblem (assets/img/brand/df-badge-source.jpg): upright, heavy, with bevel cuts. */
const MONOGRAM = (label) => { const id = `dfm${++monoId}`; return `<svg viewBox="0 0 124 72" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'} focusable="false"><defs><mask id="${id}"><rect width="124" height="72" fill="#fff"/><g stroke="#000" stroke-width="2.4" fill="none"><path d="M1 1l14 14M1 71l14-14M71 36H52M76 1l15 14M76 71l15-15"/></g></mask></defs><g fill="currentColor" mask="url(#${id})"><path fill-rule="evenodd" d="M0 0h34a36 36 0 0 1 0 72H0zM17 15h16a21 21 0 0 1 0 42H17z"/><path d="M76 0h48l-11 15H93v12h22l-9 13H93v32H76z"/></g></svg>`; };

const ICONS = {
  moon: '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  sun: '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

const NAV = [
  ['projects', '/projects/'],
  ['research', '/research/'],
  ['openSource', '/open-source/'],
  ['activities', '/activities/'],
  ['team', '/team/'],
  ['about', '/about/'],
  ['contact', '/contact/'],
];

function header(lang, path) {
  const items = NAV.map(([key, p]) => {
    const current = path === p || (p !== '/' && path.startsWith(p));
    return `<li><a href="${href(lang, p)}"${current ? ' aria-current="page"' : ''}>${T(ui.nav[key], lang)}</a></li>`;
  }).join('');
  return `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${href(lang, '/')}">${MONOGRAM()}<span class="brand-name"><strong>${T(ui.siteName, lang)}</strong><span>${T(ui.org, lang)}</span></span></a>
    <nav class="nav" id="site-nav" aria-label="${T(ui.mainNav, lang)}"><ul>${items}</ul></nav>
    <div class="header-tools">
      <a class="tool" href="${href(other(lang), path)}" hreflang="${other(lang)}" lang="${other(lang)}" title="${T(ui.langSwitchLabel, lang)}"><span class="long">${T(ui.langSwitch, lang)}</span><span class="short" aria-hidden="true">${lang === "ar" ? "EN" : "ع"}</span></a>
      <button class="tool theme-toggle" type="button" data-theme-toggle aria-pressed="false" title="${T(ui.themeToggle, lang)}"><span class="visually-hidden">${T(ui.themeToggle, lang)}</span>${ICONS.moon}${ICONS.sun}</button>
      <button class="tool menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav">${ICONS.menu}<span class="menu-label">${T(ui.menu, lang)}</span></button>
    </div>
  </div>
</header>`;
}

function footer(lang, path) {
  const link = (key, p) => `<li><a href="${href(lang, p)}">${T(ui.nav[key], lang)}</a></li>`;
  const ext = (label, url) => `<li><a href="${url}" rel="me noopener">${label}</a></li>`;
  return `<footer class="site-footer on-ink">
  <div class="wrap">
    <div class="footer-grid">
      <div class="about">
        <a class="brand" href="${href(lang, '/')}">${MONOGRAM()}<span class="brand-name"><strong>${T(ui.siteName, lang)}</strong><span>${T(ui.org, lang)}</span></span></a>
        <p>${T(site.description, lang)}</p>
      </div>
      <div><h2>${lang === 'ar' ? 'الأعمال' : 'Work'}</h2><ul>${link('projects', '/projects/')}${link('research', '/research/')}${link('openSource', '/open-source/')}</ul></div>
      <div><h2>${lang === 'ar' ? 'الفريق' : 'Team'}</h2><ul>${link('about', '/about/')}${link('team', '/team/')}${link('activities', '/activities/')}${link('contact', '/contact/')}</ul></div>
      <div><h2>${T(ui.footer.elsewhere, lang)}</h2><ul>${ext('GitHub', site.github)}${ext('Hugging Face', site.huggingface)}${ext('Facebook', site.facebook)}${ext('Instagram', site.instagram)}</ul></div>
    </div>
    <div class="footer-base">
      <span>© 2025–${new Date().getUTCFullYear()} ${T(ui.footer.rights, lang)}</span>
      <span><a href="${site.siteRepo}">${T(ui.footer.code, lang)}</a> · <a href="${href(other(lang), path)}" hreflang="${other(lang)}" lang="${other(lang)}">${T(ui.langSwitch, lang)}</a></span>
    </div>
  </div>
</footer>`;
}

const orgLd = () => ({
  '@type': 'Organization',
  '@id': `${site.url}/#org`,
  name: site.name.en,
  alternateName: site.alternateNames,
  url: `${site.url}/`,
  logo: abs('/assets/img/brand/df-badge-480.webp'),
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { '@type': 'PostalAddress', addressLocality: 'Benha', addressRegion: 'Qalyubia', addressCountry: 'EG' },
  parentOrganization: { '@type': 'GovernmentOrganization', name: 'Benha Educational Administration' },
  sameAs: [site.github, site.huggingface, site.facebook, site.instagram],
});

const crumbsLd = (lang, trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(href(lang, p)) })),
});

function crumbs(lang, trail) {
  return `<nav class="crumbs" aria-label="${T(ui.breadcrumb, lang)}"><ol>${trail
    .map(([name, p], i) => (i === trail.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href(lang, p)}">${esc(name)}</a></li>`))
    .join('')}</ol></nav>`;
}

function layout({ lang, path, title, description, body, ld = [], ogImage, ogType = 'website', fullTitle = false }) {
  const pageTitle = fullTitle ? title : `${title} | ${t(ui.siteName, lang)}`;
  const url = abs(href(lang, path));
  const img = ogImage ?? '/assets/img/brand/og.jpg';
  const graph = ld.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replaceAll('<', '\\u003c')}</script>` : '';
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ar" href="${abs(href('ar', path))}">
<link rel="alternate" hreflang="en" href="${abs(href('en', path))}">
<link rel="alternate" hreflang="x-default" href="${abs(href('ar', path))}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${T(ui.siteNameLong, lang)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:locale:alternate" content="${OG_LOCALE[other(lang)]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B0F1A">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/brand/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/plex-arabic-400-${lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_V.css}">
<script>(()=>{const d=document.documentElement;d.classList.add('js');try{const t=localStorage.getItem('theme');if(t==='dark'||t==='light')d.dataset.theme=t}catch(e){}})();</script>
<script src="/assets/js/site.js?v=${ASSET_V.js}" defer></script>
${graph}
</head>
<body>
<a class="skip-link" href="#main">${T(ui.skip, lang)}</a>
${header(lang, path)}
<main id="main">
${body}
</main>
${footer(lang, path)}
</body>
</html>
`;
}

// ---------------------------------------------------------------- components
const status = (s, lang) => `<span class="status status-${s}">${T(ui.status[s], lang)}</span>`;

function picture(base, alt, { sizes, w, h, lazy = true, widths }) {
  const srcset = widths.map((x) => `${base}-${x}.webp ${x}w`).join(', ');
  return `<img src="${base}-${widths.at(-1)}.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
}

function shot(p, lang, lazy = true) {
  if (!p.screenshot) {
    return `<div class="shot"><div class="shot-placeholder">${lang === 'ar' ? 'لا توجد نسخة مستضافة حاليًا لالتقاط صورة منها.' : 'No hosted version to capture a screenshot from right now.'}</div></div>`;
  }
  const alt = lang === 'ar' ? `لقطة شاشة من النسخة التجريبية لمشروع ${p.name}` : `Screenshot of the ${p.name} live demo`;
  return `<figure class="shot">${picture(`/assets/img/projects/${p.slug}`, alt, { widths: [800, 1600], w: 1600, h: 1000, lazy, sizes: '(min-width: 56rem) 40rem, 100vw' })}</figure>`;
}

function projectRow(p, lang) {
  return `<li class="index-row" data-domain="${p.domain}">
  <div class="name"><a href="${href(lang, `/projects/${p.slug}/`)}">${esc(p.name)}</a><span class="tagline">${T(p.tagline, lang)}</span></div>
  <div class="meta-mobile"><span class="cell">${T(ui.domain[p.domain], lang)}</span><span class="cell">${status(p.status, lang)}</span><span class="year">${p.year}</span></div>
</li>`;
}

function paperItem(r, lang, headingLevel = 'h3') {
  const authors = (r.authors ?? []).map((a) => personName(a, lang));
  return `<li class="paper">
  <div class="paper-meta"><span class="kind">${T(ui.researchKind[r.kind], lang)}</span><span>${T(r.field, lang)}</span><time datetime="${r.date}">${date(r.date, lang, 'month')}</time></div>
  <div>
    <${headingLevel}><span class="short">${esc(r.short)}</span><a class="en-block" lang="en" dir="ltr" href="${href(lang, `/research/${r.slug}/`)}">${esc(r.title)}</a></${headingLevel}>
    <p class="excerpt">${T(r.abstract, lang).split(/(?<=[.؟!])\s/)[0]}</p>
    ${authors.length ? `<p class="byline">${T(ui.meta.authors, lang)}: ${list(authors, lang)}</p>` : ''}
    <p class="links"><a class="link-arrow" href="${href(lang, `/research/${r.slug}/`)}">${T(ui.common.readMore, lang)} ${arrow}</a><a href="${r.pdf}" type="application/pdf">${T(ui.research.download, lang)}</a></p>
  </div>
</li>`;
}

// ---------------------------------------------------------------- pages
const out = new Map(); // path on disk -> html

function emit(lang, path, html) {
  const file = join(lang === 'ar' ? '' : 'en', path, 'index.html');
  out.set(file, html);
}

function home(lang) {
  const H = pages.home;
  const featured = sortedProjects.filter((p) => p.featured);
  const featureList = featured
    .map(
      (p, i) => `<li class="feature">
  <div class="feature-media">${shot(p, lang, i > 0)}</div>
  <div>
    <div class="meta-line"><span>${T(ui.domain[p.domain], lang)}</span>${status(p.status, lang)}</div>
    <h3><a href="${href(lang, `/projects/${p.slug}/`)}">${esc(p.name)}</a></h3>
    <p class="tagline">${T(p.tagline, lang)}</p>
    <p class="summary">${T(p.summary, lang)}</p>
    <p class="links"><a class="link-arrow" href="${href(lang, `/projects/${p.slug}/`)}">${T(ui.common.readMore, lang)} ${arrow}</a>${p.demo ? `<a class="ext" href="${p.demo}" rel="noopener">${T(ui.meta.demo, lang)}</a>` : ''}<a class="ext" href="${p.repo}" rel="noopener">GitHub</a></p>
  </div>
</li>`,
    )
    .join('');
  const others = sortedProjects.filter((p) => !p.featured);
  const facts = [
    [projects.length, H.facts.projects],
    [research.length, H.facts.research],
    [members.length, H.facts.members],
    [activities.length, H.facts.activities],
  ];
  const body = `
<section class="hero on-ink" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div>
      <p class="kicker">${T(H.kicker, lang)}</p>
      <h1 id="hero-title">${T(H.heading, lang)}</h1>
      <p class="lead">${T(H.lead, lang)}</p>
      <div class="actions"><a class="btn btn-primary" href="${href(lang, '/projects/')}">${T(H.ctaProjects, lang)} ${arrow}</a><a class="btn btn-secondary" href="${href(lang, '/research/')}">${T(H.ctaResearch, lang)}</a></div>
    </div>
    <div>
      <dl class="facts">${facts.map(([n, label]) => `<div><dt>${T(label, lang)}</dt><dd>${n}</dd></div>`).join('')}</dl>
      <p class="tagline-mono" lang="en">Ideas · Code · Impact</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="s-projects">
  <div class="wrap">
    <header class="sec-head"><span class="label-num">01</span><h2 id="s-projects">${T(H.projectsTitle, lang)}</h2><a class="link-arrow" href="${href(lang, '/projects/')}">${T(ui.common.allProjects, lang)} (${projects.length}) ${arrow}</a></header>
    <ul class="feature-list">${featureList}</ul>
    <h3 class="visually-hidden">${T(ui.common.allProjects, lang)}</h3>
    <ul class="index" style="margin-block-start: var(--space-8)">${others.map((p) => projectRow(p, lang)).join('')}</ul>
  </div>
</section>

<section class="section tint" aria-labelledby="s-research">
  <div class="wrap">
    <header class="sec-head"><span class="label-num">02</span><h2 id="s-research">${T(H.researchTitle, lang)}</h2><a class="link-arrow" href="${href(lang, '/research/')}">${T(ui.common.allResearch, lang)} (${research.length}) ${arrow}</a></header>
    <ul class="papers">${sortedResearch.slice(0, 3).map((r) => paperItem(r, lang)).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="s-principles">
  <div class="wrap">
    <header class="sec-head"><span class="label-num">03</span><h2 id="s-principles">${T(H.principlesTitle, lang)}</h2></header>
    <ul class="columns three">${H.principles.map((p) => `<li><h3>${T(p.title, lang)}</h3><p>${T(p.text, lang)}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="s-activity">
  <div class="wrap">
    <header class="sec-head"><span class="label-num">04</span><h2 id="s-activity">${T(H.activitiesTitle, lang)}</h2><a class="link-arrow" href="${href(lang, '/activities/')}">${T(ui.common.allActivities, lang)} ${arrow}</a></header>
    <ul class="home-events">${sortedActivities
      .slice(0, 5)
      .map((a) => `<li><time datetime="${a.date}">${date(a.date, lang, a.precision ?? 'day')}</time><div><span class="label">${T(ui.activityKind[a.kind], lang)}</span><h3>${T(a.title, lang)}</h3></div></li>`)
      .join('')}</ul>
  </div>
</section>

<section class="section tint" aria-labelledby="s-context">
  <div class="wrap context-band">
    <div class="measure"><h2 id="s-context" style="font-size: var(--step-2)">${T(H.contextTitle, lang)}</h2><p style="margin-block-start: var(--space-3); color: var(--text-2)">${T(H.contextText, lang)}</p></div>
    <div class="actions" style="display:flex;gap:var(--space-3);flex-wrap:wrap"><a class="btn btn-secondary" href="${href(lang, '/about/')}">${T(ui.nav.about, lang)}</a><a class="btn btn-primary" href="${href(lang, '/contact/')}">${T(ui.nav.contact, lang)} ${arrow}</a></div>
  </div>
</section>`;
  emit(lang, '', layout({
    lang, path: '/', title: t(H.title, lang), description: t(H.description, lang), body, fullTitle: true,
    ld: [orgLd(), { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name.en, alternateName: site.name.ar, inLanguage: ['ar', 'en'], publisher: { '@id': `${site.url}/#org` } }],
  }));
}

function pageHead(lang, trail, title, lead, compact = false) {
  return `<div class="page-head${compact ? ' compact' : ''}"><div class="wrap">${crumbs(lang, trail)}<h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;
}

function projectsIndex(lang) {
  const P = ui.list.projects;
  const domains = [...new Set(sortedProjects.map((p) => p.domain))];
  const count = (d) => sortedProjects.filter((p) => p.domain === d).length;
  const trail = [[t(ui.home, lang), '/'], [t(P.title, lang), '/projects/']];
  const body = `${pageHead(lang, trail, T(P.title, lang), T(P.intro, lang))}
<section class="section"><div class="wrap">
  <div class="filters" data-filter role="group" aria-label="${T(ui.filter.label, lang)}" hidden>
    <button type="button" data-value="all" aria-pressed="true">${T(ui.filter.all, lang)}<span class="count">${sortedProjects.length}</span></button>
    ${domains.map((d) => `<button type="button" data-value="${d}" aria-pressed="false">${T(ui.domain[d], lang)}<span class="count">${count(d)}</span></button>`).join('')}
  </div>
  <p class="filter-status" data-filter-status data-template="{n} ${T(ui.filter.shown, lang)}" aria-live="polite"></p>
  <div class="index-head label" aria-hidden="true"><span>${lang === 'ar' ? 'المشروع' : 'Project'}</span><span>${T(ui.meta.domain, lang)}</span><span>${T(ui.meta.status, lang)}</span><span>${T(ui.meta.year, lang)}</span></div>
  <ul class="index" data-filter-list>${sortedProjects.map((p) => projectRow(p, lang)).join('')}</ul>
  <div class="empty-state" data-filter-empty hidden><p>${T(ui.filter.empty, lang)}</p><button class="btn btn-secondary" type="button" data-filter-reset>${T(ui.filter.reset, lang)}</button></div>
</div></section>`;
  emit(lang, 'projects', layout({
    lang, path: '/projects/', title: t(P.title, lang), description: t(P.description, lang), body,
    ld: [crumbsLd(lang, trail), {
      '@type': 'CollectionPage', name: t(P.title, lang), url: abs(href(lang, '/projects/')),
      mainEntity: { '@type': 'ItemList', itemListElement: sortedProjects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(href(lang, `/projects/${p.slug}/`)), name: p.name })) },
    }],
  }));
}

function projectPage(p, i, lang) {
  const trail = [[t(ui.home, lang), '/'], [t(ui.list.projects.title, lang), '/projects/'], [p.name, `/projects/${p.slug}/`]];
  const contributors = (p.contributors ?? []).map((c) => personName(c, lang));
  const related = (p.research ?? []).map((s) => researchBySlug.get(s));
  const prev = sortedProjects[(i - 1 + sortedProjects.length) % sortedProjects.length];
  const next = sortedProjects[(i + 1) % sortedProjects.length];
  const licenceNote = p.license
    ? (lang === 'ar' ? `الكود مرخّص بترخيص ${p.license}، ويمكن استخدامه وتعديله وفق شروطه.` : `The code is licensed under ${p.license} and can be used and modified under its terms.`)
    : (lang === 'ar' ? 'لا يحتوي المستودع على ملف ترخيص بعد، لذلك يمكن قراءة الكود لكن إعادة استخدامه تحتاج إلى إذن من الفريق.' : 'The repository has no licence file yet, so the code can be read but reusing it needs the team’s permission.');
  const sections = [
    ['problem', p.problem],
    ['solution', p.solution],
  ].map(([k, v]) => `<h2>${T(ui.project[k], lang)}</h2><p>${T(v, lang)}</p>`).join('');
  const body = `${pageHead(lang, trail, `${esc(p.name)}<span class="visually-hidden"> — </span>`, T(p.tagline, lang))}
<div class="wrap">
  <div style="padding-block-start: var(--space-6)">${shot(p, lang, false)}</div>
  <div class="detail">
    <article class="prose">
      <p style="font-size: var(--step-1); color: var(--text)">${T(p.summary, lang)}</p>
      ${sections}
      <h2>${T(ui.project.features, lang)}</h2>
      <ul>${p.features.map((f) => `<li>${T(f, lang)}</li>`).join('')}</ul>
      ${p.architecture ? `<h2>${T(ui.project.architecture, lang)}</h2><p>${T(p.architecture, lang)}</p>` : ''}
      ${p.evaluation ? `<h2>${T(ui.project.evaluation, lang)}</h2><p>${T(p.evaluation, lang)}</p>` : ''}
      ${p.recognition ? `<h2>${T(ui.project.recognition, lang)}</h2><p>${T(p.recognition, lang)}</p>` : ''}
      ${related.length ? `<h2>${T(ui.project.related, lang)}</h2><ul>${related.map((r) => `<li><a lang="en" dir="ltr" class="en-inline" href="${href(lang, `/research/${r.slug}/`)}">${esc(r.title)}</a></li>`).join('')}</ul>` : ''}
      <h2>${T(ui.project.contribute, lang)}</h2>
      <p>${licenceNote} ${lang === 'ar' ? 'للإبلاغ عن مشكلة أو اقتراح تحسين، افتح Issue في المستودع، أو اطّلع على' : 'To report a problem or suggest an improvement, open an issue in the repository, or read'} <a href="${href(lang, '/open-source/')}">${lang === 'ar' ? 'طريقة المساهمة' : 'how to contribute'}</a>.</p>
    </article>
    <aside aria-label="${lang === 'ar' ? 'معلومات المشروع' : 'Project facts'}">
      <div class="facts-panel"><dl>
        <div><dt>${T(ui.meta.status, lang)}</dt><dd>${status(p.status, lang)}</dd></div>
        <div><dt>${T(ui.meta.domain, lang)}</dt><dd><a href="${href(lang, '/projects/')}?domain=${p.domain}">${T(ui.domain[p.domain], lang)}</a></dd></div>
        <div><dt>${T(ui.meta.year, lang)}</dt><dd>${p.year}</dd></div>
        <div><dt>${T(ui.meta.contributors, lang)}</dt><dd>${contributors.length ? list(contributors, lang) : `<span style="color:var(--muted)">${T(ui.meta.contributorsUnknown, lang)}</span>`}</dd></div>
        <div><dt>${T(ui.meta.stack, lang)}</dt><dd class="stack" lang="en" dir="ltr">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</dd></div>
        <div><dt>${T(ui.meta.license, lang)}</dt><dd>${p.license ? esc(p.license) : T(ui.meta.noLicense, lang)}</dd></div>
        <div><dt>${T(ui.meta.docs, lang)}</dt><dd>${T(p.docs === 'readme' ? ui.meta.docsReadme : ui.meta.docsNone, lang)}</dd></div>
        ${(p.extraLinks ?? []).map((x) => `<div><dt>${lang === 'ar' ? 'روابط' : 'Links'}</dt><dd><a class="ext" href="${x.url}" rel="noopener">${T(x.label, lang)}</a></dd></div>`).join('')}
      </dl></div>
      <div class="panel-actions">
        ${p.demo ? `<a class="btn btn-primary ext" href="${p.demo}" rel="noopener">${T(ui.project.openDemo, lang)}</a>` : ''}
        <a class="btn btn-secondary ext" href="${p.repo}" rel="noopener">${T(ui.project.openRepo, lang)}</a>
      </div>
    </aside>
  </div>
  <nav class="pager" aria-label="${lang === 'ar' ? 'مشاريع أخرى' : 'More projects'}">
    <a class="prev" href="${href(lang, `/projects/${prev.slug}/`)}"><span>${T(ui.project.prev, lang)}</span><strong>${esc(prev.name)}</strong></a>
    <a class="next" href="${href(lang, `/projects/${next.slug}/`)}"><span>${T(ui.project.next, lang)}</span><strong>${esc(next.name)}</strong></a>
  </nav>
</div>`;
  const desc = `${p.name}: ${t(p.tagline, lang)}. ${t(p.summary, lang)}`.slice(0, 300);
  emit(lang, `projects/${p.slug}`, layout({
    lang, path: `/projects/${p.slug}/`, title: `${p.name} — ${t(p.tagline, lang)}`, description: desc, body, ogType: 'article',
    ogImage: p.screenshot ? `/assets/img/projects/${p.slug}-og.jpg` : undefined,
    ld: [crumbsLd(lang, trail), {
      '@type': 'SoftwareSourceCode',
      name: p.name,
      description: t(p.summary, lang),
      url: abs(href(lang, `/projects/${p.slug}/`)),
      codeRepository: p.repo,
      programmingLanguage: p.stack,
      inLanguage: lang,
      ...(p.license ? { license: `https://spdx.org/licenses/${p.license}.html` } : {}),
      ...(p.demo ? { sameAs: p.demo } : {}),
      ...(p.screenshot ? { image: abs(`/assets/img/projects/${p.slug}-1600.webp`) } : {}),
      creator: { '@id': `${site.url}/#org` },
      ...(contributors.length ? { contributor: (p.contributors ?? []).map((c) => ({ '@type': 'Person', name: personPlain(c, 'en') })) } : {}),
    }],
  }));
}

function researchIndex(lang) {
  const R = ui.list.research;
  const trail = [[t(ui.home, lang), '/'], [t(R.title, lang), '/research/']];
  const body = `${pageHead(lang, trail, T(R.title, lang), T(R.intro, lang))}
<section class="section"><div class="wrap"><ul class="papers">${sortedResearch.map((r) => paperItem(r, lang, 'h2')).join('')}</ul></div></section>`;
  emit(lang, 'research', layout({
    lang, path: '/research/', title: t(R.title, lang), description: t(R.description, lang), body,
    ld: [crumbsLd(lang, trail), {
      '@type': 'CollectionPage', name: t(R.title, lang), url: abs(href(lang, '/research/')),
      mainEntity: { '@type': 'ItemList', itemListElement: sortedResearch.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(href(lang, `/research/${r.slug}/`)), name: r.title })) },
    }],
  }));
}

function citation(r) {
  const names = (r.authors ?? []).map((a) => personPlain(a, 'en'));
  const who = names.length ? names.join(', ') : 'DF Team';
  return `${who} (${year(r.date)}). ${r.title}. DF Team, Benha Educational Administration, Egypt. ${abs(r.pdf)}`;
}

function researchPage(r, lang) {
  const trail = [[t(ui.home, lang), '/'], [t(ui.list.research.title, lang), '/research/'], [r.short, `/research/${r.slug}/`]];
  const authors = (r.authors ?? []).map((a) => personName(a, lang));
  const project = r.project ? projectBySlug.get(r.project) : null;
  const pdfBytes = statSync(join(ROOT, r.pdf.slice(1))).size;
  const pdfSize = pdfBytes > 1e6 ? `${(pdfBytes / 1e6).toFixed(1)} MB` : `${Math.round(pdfBytes / 1e3)} KB`;
  const paperLang = r.paperLanguage === 'ar' ? ui.meta.languageAr : ui.meta.languageEn;
  const titleHtml = `<span class="short" style="display:block;font-family:var(--mono);font-size:1rem;color:var(--brand-text);margin-block-end:var(--space-3)">${esc(r.short)}</span><span class="en-block" lang="en" dir="ltr">${esc(r.title)}</span>`;
  const body = `<div class="page-head compact"><div class="wrap">${crumbs(lang, trail)}
  <h1>${titleHtml}</h1>
  <p class="meta-line" style="margin-block-start: var(--space-4)"><span><strong style="color:var(--text)">${T(ui.researchKind[r.kind], lang)}</strong></span><span>${T(r.field, lang)}</span><time datetime="${r.date}">${date(r.date, lang, 'month')}</time></p>
  ${authors.length ? `<p style="margin-block-start: var(--space-2); color: var(--text-2)">${T(ui.meta.authors, lang)}: ${list(authors, lang)}${r.affiliation ? ` · ${T(r.affiliation, lang)}` : ''}</p>` : ''}
</div></div>
<div class="wrap"><div class="detail">
  <article class="prose">
    <p class="callout"><strong>${lang === 'ar' ? 'حالة البحث: ' : 'Status: '}</strong>${T(r.statusNote, lang)}</p>
    <h2>${T(ui.research.abstract, lang)}</h2><p>${T(r.abstract, lang)}</p>
    <h2>${T(ui.research.problem, lang)}</h2><p>${T(r.problem, lang)}</p>
    <h2>${T(ui.research.objectives, lang)}</h2><ul>${r.objectives.map((o) => `<li>${T(o, lang)}</li>`).join('')}</ul>
    <h2>${T(ui.research.methodology, lang)}</h2><p>${T(r.methodology, lang)}</p>
    <h2>${T(ui.research.findings, lang)}</h2><ul>${r.findings.map((o) => `<li>${T(o, lang)}</li>`).join('')}</ul>
    <h2>${T(ui.research.limitations, lang)}</h2><p>${T(r.limitations, lang)}</p>
    ${project ? `<h2>${T(ui.research.relatedProject, lang)}</h2><p><a href="${href(lang, `/projects/${project.slug}/`)}">${esc(project.name)}</a>: ${T(project.tagline, lang)}</p>` : ''}
    <h2>${T(ui.research.cite, lang)}</h2><p class="cite">${esc(citation(r))}</p>
  </article>
  <aside aria-label="${lang === 'ar' ? 'معلومات البحث' : 'Paper facts'}">
    <div class="panel-actions" style="margin-block: 0 var(--space-4)">
      <a class="btn btn-primary" href="${r.pdf}" type="application/pdf">${T(ui.research.download, lang)}</a>
      ${r.repo ? `<a class="btn btn-secondary ext" href="${r.repo}" rel="noopener">${T(ui.research.code, lang)}</a>` : ''}
    </div>
    <div class="facts-panel"><dl>
      <div><dt>${T(ui.meta.document, lang)}</dt><dd>PDF · ${r.pages} ${T(ui.meta.pages, lang)} · ${pdfSize} · ${T(paperLang, lang)}</dd></div>
      ${r.category ? `<div><dt>${T(ui.meta.category, lang)}</dt><dd lang="en" dir="ltr" style="text-align:start">${esc(r.category)}</dd></div>` : ''}
      <div><dt>${T(ui.meta.repo, lang)}</dt><dd>${r.repo ? `<a class="ext" href="${r.repo}" rel="noopener" dir="ltr">${esc(r.repo.replace('https://github.com/', ''))}</a>` : T(ui.meta.privateRepo, lang)}</dd></div>
      ${r.keywords.length ? `<div><dt>${lang === 'ar' ? 'كلمات مفتاحية' : 'Keywords'}</dt><dd><ul class="keywords" lang="en">${r.keywords.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></dd></div>` : ''}
    </dl></div>
  </aside>
</div></div>`;
  emit(lang, `research/${r.slug}`, layout({
    lang, path: `/research/${r.slug}/`, title: `${r.short}: ${t(r.field, lang)}`, ogType: 'article',
    description: t(r.abstract, lang).slice(0, 290).replace(/\s\S*$/, '') + '…',
    body,
    ld: [crumbsLd(lang, trail), {
      '@type': 'ScholarlyArticle',
      headline: r.title.length > 110 ? `${r.short}: ${r.title.split(':').slice(1).join(':').trim()}`.slice(0, 110) : r.title,
      name: r.title,
      abstract: r.abstract.en,
      datePublished: r.date,
      inLanguage: r.paperLanguage,
      keywords: r.keywords.join(', '),
      url: abs(href(lang, `/research/${r.slug}/`)),
      encoding: { '@type': 'MediaObject', contentUrl: abs(r.pdf), encodingFormat: 'application/pdf' },
      ...(r.authors?.length ? { author: r.authors.map((a) => ({ '@type': 'Person', name: personPlain(a, 'en') })) } : { author: { '@id': `${site.url}/#org` } }),
      publisher: { '@id': `${site.url}/#org` },
      ...(r.repo ? { isBasedOn: r.repo } : {}),
    }],
  }));
}

function openSource(lang) {
  const O = pages.openSource;
  const trail = [[t(ui.home, lang), '/'], [t(O.title, lang), '/open-source/']];
  const rows = [
    ...sortedProjects.map((p) => ({ name: p.name, page: `/projects/${p.slug}/`, repo: p.repo, type: O.typeProject, license: p.license, docs: p.docs })),
    ...sortedResearch.filter((r) => r.repo && !r.project).map((r) => ({ name: r.short, page: `/research/${r.slug}/`, repo: r.repo, type: O.typeResearch, license: r.license ?? null, docs: 'readme' })),
    ...sortedResearch.filter((r) => r.repo && r.project).map((r) => ({ name: r.short, page: `/research/${r.slug}/`, repo: r.repo, type: O.typeResearch, license: r.license ?? null, docs: 'readme' })),
    { name: 'dfteam-eg.com', page: '/', repo: site.siteRepo, type: O.typeSite, license: 'MIT', docs: 'readme' },
  ];
  const licensed = rows.filter((r) => r.license).length;
  const body = `${pageHead(lang, trail, T(O.title, lang), T(O.intro, lang))}
<section class="section"><div class="wrap">
  <header class="sec-head"><h2>${T(O.tableTitle, lang)}</h2><a class="link-arrow ext" href="${site.github}" rel="noopener">${T(O.moreRepos, lang)}</a></header>
  <p style="color:var(--text-2);margin-block-end:var(--space-5)">${lang === 'ar' ? `${rows.length} مستودعًا عامًا، منها ${licensed} بملف ترخيص.` : `${rows.length} public repositories, ${licensed} of them with a licence file.`}</p>
  <div class="table-wrap"><table>
    <thead><tr><th scope="col">${T(O.col.repo, lang)}</th><th scope="col">${T(O.col.type, lang)}</th><th scope="col">${T(O.col.license, lang)}</th><th scope="col">${T(O.col.docs, lang)}</th></tr></thead>
    <tbody>${rows
      .map((r) => `<tr><td><a href="${href(lang, r.page)}">${esc(r.name)}</a><br><a class="ext" href="${r.repo}" rel="noopener" dir="ltr" style="font-size:0.85rem;color:var(--muted)">${esc(r.repo.replace('https://github.com/', ''))}</a></td><td>${T(r.type, lang)}</td><td${r.license ? '' : ' class="muted"'}>${r.license ? esc(r.license) : T(ui.meta.noLicense, lang)}</td><td${r.docs === 'readme' ? '' : ' class="muted"'}>${r.docs === 'readme' ? 'README' : T(ui.meta.docsNone, lang)}</td></tr>`)
      .join('')}</tbody>
  </table></div>
</div></section>
<section class="section tint"><div class="wrap split">
  <div><h2 style="font-size:var(--step-2)">${T(O.licenceTitle, lang)}</h2></div>
  <div class="prose"><p>${T(O.licence, lang)}</p></div>
</div></section>
<section class="section"><div class="wrap split">
  <div><h2 style="font-size:var(--step-2)">${T(O.contributeTitle, lang)}</h2></div>
  <div class="prose"><ol>${O.contribute.map((c) => `<li>${T(c, lang)}</li>`).join('')}</ol><p>${lang === 'ar' ? 'لأي سؤال قبل المساهمة' : 'Questions before contributing?'} <a href="${href(lang, '/contact/')}">${T(ui.nav.contact, lang)}</a>.</p></div>
</div></section>`;
  emit(lang, 'open-source', layout({ lang, path: '/open-source/', title: t(O.title, lang), description: t(O.description, lang), body, ld: [crumbsLd(lang, trail)] }));
}

function activitiesPage(lang) {
  const A = ui.list.activities;
  const trail = [[t(ui.home, lang), '/'], [t(A.title, lang), '/activities/']];
  const years = [...new Set(sortedActivities.map((a) => year(a.date)))];
  const body = `${pageHead(lang, trail, T(A.title, lang), T(A.intro, lang))}
<section class="section"><div class="wrap">${years
    .map((y) => `<section class="timeline-year" aria-labelledby="y${y}"><h2 id="y${y}">${y}</h2><ol class="events">${sortedActivities
      .filter((a) => year(a.date) === y)
      .map((a) => `<li class="event${a.photo ? ' has-photo' : ''}" id="${a.id}">
  <div>
    <p class="meta-line"><time datetime="${a.date}">${date(a.date, lang, a.precision ?? 'day')}</time><span>${T(ui.activityKind[a.kind], lang)}</span></p>
    <h3>${T(a.title, lang)}</h3>
    <p>${T(a.summary, lang)}</p>
    ${a.place || a.lead ? `<p class="where">${[a.place ? T(a.place, lang) : '', a.lead ? `${lang === 'ar' ? 'التدريب: ' : 'Led by '}${T(a.lead, lang)}` : ''].filter(Boolean).join(' · ')}</p>` : ''}
  </div>
  ${a.photo ? picture(`/assets/img/activities/${a.id}`, `${lang === 'ar' ? 'صورة من' : 'Photo from'}: ${t(a.title, lang)}`, { widths: [480, 960], w: 960, h: 720, sizes: '13rem' }) : ''}
</li>`)
      .join('')}</ol></section>`)
    .join('')}</div></section>`;
  emit(lang, 'activities', layout({ lang, path: '/activities/', title: t(A.title, lang), description: t(A.description, lang), body, ld: [crumbsLd(lang, trail)] }));
}

function teamPage(lang) {
  const M = ui.list.team;
  const trail = [[t(ui.home, lang), '/'], [t(M.title, lang), '/team/']];
  const card = (p) => {
    const credits = creditsFor(p.id);
    return `<li class="person" id="${p.id}">
  ${p.photo ? picture(`/assets/img/team/${p.id}`, t(p.name, lang), { widths: [160, 320], w: 320, h: 320, sizes: '10rem' }) : `<div class="no-photo" aria-hidden="true">${esc(t(p.name, lang).replace(/^أ\. /, '').slice(0, 1))}</div>`}
  <div><h3>${T(p.name, lang)}</h3><p>${T(p.role, lang)}</p>${credits.length ? `<p class="works">${T(M.worksOn, lang)}: ${credits.map((c) => `<a href="${href(lang, `/${c.kind}/${c.slug}/`)}">${esc(c.name)}</a>`).join(lang === 'ar' ? '، ' : ', ')}</p>` : ''}</div>
</li>`;
  };
  const unitOrder = ['programming', 'robotics', 'media', 'operations'];
  const memberUnits = unitOrder
    .map((u) => [u, people.filter((p) => p.group === 'member' && p.unit === u)])
    .filter(([, xs]) => xs.length)
    .map(([u, xs]) => `<section class="unit" aria-labelledby="u-${u}"><h3 id="u-${u}">${T(M.units[u], lang)}</h3><ul class="people">${xs.map(card).join('')}</ul></section>`)
    .join('');
  const body = `${pageHead(lang, trail, T(M.title, lang), T(M.intro, lang))}
<section class="section"><div class="wrap">
  <section class="team-group" aria-labelledby="g-sup"><h2 id="g-sup">${T(M.supervision, lang)}</h2><ul class="people wide">${people.filter((p) => p.group === 'supervision').map(card).join('')}</ul></section>
  <section class="team-group" aria-labelledby="g-lead"><h2 id="g-lead">${T(M.leadership, lang)}</h2><ul class="people">${people.filter((p) => p.group === 'leadership').map(card).join('')}</ul></section>
  <section class="team-group" aria-labelledby="g-mem"><h2 id="g-mem">${T(M.members, lang)}</h2>${memberUnits}</section>
</div></section>`;
  emit(lang, 'team', layout({ lang, path: '/team/', title: t(M.title, lang), description: t(M.description, lang), body, ld: [crumbsLd(lang, trail)] }));
}

function aboutPage(lang) {
  const A = pages.about;
  const trail = [[t(ui.home, lang), '/'], [t(A.title, lang), '/about/']];
  const body = `${pageHead(lang, trail, T(A.title, lang), T(A.intro, lang))}
<section class="section"><div class="wrap split">
  <div><img class="emblem" src="/assets/img/brand/df-badge-480.webp" width="480" height="480" alt="${T(A.logoAlt, lang)}" loading="lazy" decoding="async"></div>
  <div class="prose"><h2>${T(A.historyTitle, lang)}</h2><p>${T(A.history, lang)}</p><p><a class="link-arrow" href="${href(lang, '/activities/')}">${T(ui.common.allActivities, lang)} ${arrow}</a></p></div>
</div></section>
<section class="section tint"><div class="wrap"><ul class="columns two">
  <li><h2 style="font-size:var(--step-1);margin-block-end:var(--space-2)">${T(A.visionTitle, lang)}</h2><p>${T(A.vision, lang)}</p></li>
  <li><h2 style="font-size:var(--step-1);margin-block-end:var(--space-2)">${T(A.missionTitle, lang)}</h2><p>${T(A.mission, lang)}</p></li>
</ul></div></section>
<section class="section"><div class="wrap">
  <header class="sec-head"><h2>${T(A.valuesTitle, lang)}</h2></header>
  <ul class="columns five">${A.values.map((v) => `<li><h3>${T(v.title, lang)}</h3><p>${T(v.text, lang)}</p></li>`).join('')}</ul>
</div></section>
<section class="section"><div class="wrap">
  <header class="sec-head"><h2>${T(A.unitsTitle, lang)}</h2><a class="link-arrow" href="${href(lang, '/team/')}">${T(ui.nav.team, lang)} ${arrow}</a></header>
  <ul class="columns four">${A.units.map((v) => `<li><h3>${T(v.title, lang)}</h3><p>${T(v.text, lang)}</p></li>`).join('')}</ul>
</div></section>
<section class="section tint"><div class="wrap split">
  <div><h2 style="font-size:var(--step-2)">${T(A.contextTitle, lang)}</h2></div>
  <div class="prose"><p>${T(A.context, lang)}</p></div>
</div></section>`;
  emit(lang, 'about', layout({ lang, path: '/about/', title: t(A.title, lang), description: t(A.description, lang), body, ld: [crumbsLd(lang, trail), { '@type': 'AboutPage', url: abs(href(lang, '/about/')), about: { '@id': `${site.url}/#org` } }, orgLd()] }));
}

function contactPage(lang) {
  const C = pages.contact;
  const trail = [[t(ui.home, lang), '/'], [t(C.title, lang), '/contact/']];
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(t(C.emailSubject, lang))}`;
  const body = `${pageHead(lang, trail, T(C.title, lang), T(C.intro, lang))}
<section class="section"><div class="wrap split">
  <div><h2 style="font-size:var(--step-2)">${T(C.channelsTitle, lang)}</h2></div>
  <dl class="contact-list">
    <div><dt>${T(C.email, lang)}</dt><dd><a href="mailto:${site.email}" class="ltr">${site.email}</a></dd></div>
    <div><dt>${T(C.phone, lang)}</dt><dd><a href="tel:${site.phone}" class="ltr">${site.phoneDisplay}</a></dd></div>
    <div><dt>${T(C.address, lang)}</dt><dd>${T(site.address, lang)}</dd></div>
    <div><dt>${T(C.social, lang)}</dt><dd><a href="${site.github}" rel="me noopener">GitHub</a> · <a href="${site.huggingface}" rel="me noopener">Hugging Face</a> · <a href="${site.facebook}" rel="me noopener">Facebook</a> · <a href="${site.instagram}" rel="me noopener">Instagram</a></dd></div>
  </dl>
</div></section>
<section class="section tint" id="join"><div class="wrap split">
  <div><h2 style="font-size:var(--step-2)">${T(C.joinTitle, lang)}</h2></div>
  <div class="prose"><ul>${C.join.map((j) => `<li>${T(j, lang)}</li>`).join('')}</ul><p>${T(C.joinHow, lang)}</p><p><a class="btn btn-primary" href="${mail}">${site.email}</a></p></div>
</div></section>`;
  emit(lang, 'contact', layout({ lang, path: '/contact/', title: t(C.title, lang), description: t(C.description, lang), body, ld: [crumbsLd(lang, trail), { '@type': 'ContactPage', url: abs(href(lang, '/contact/')), about: { '@id': `${site.url}/#org` } }] }));
}

function notFound() {
  const N = ui.notFound;
  const col = (lang) => `<div lang="${HTML_LANG[lang]}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><p class="code">404</p><h1>${T(N.title, lang)}</h1><p style="color:var(--text-2);max-width:40ch">${T(N.text, lang)}</p>
  <ul style="list-style:none;display:grid;gap:var(--space-2);margin-block-start:var(--space-5)">
    <li><a class="link-arrow" href="${href(lang, '/')}">${T(N.home, lang)}</a></li>
    <li><a href="${href(lang, '/projects/')}">${T(ui.nav.projects, lang)}</a> · <a href="${href(lang, '/research/')}">${T(ui.nav.research, lang)}</a> · <a href="${href(lang, '/contact/')}">${T(ui.nav.contact, lang)}</a></li>
  </ul></div>`;
  const html = layout({
    lang: 'ar', path: '/', title: `${t(N.title, 'ar')} · ${t(N.title, 'en')}`, description: t(N.text, 'en'),
    body: `<section class="notfound"><div class="wrap pair">${col('ar')}${col('en')}</div></section>`,
  }).replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"')
    .replace(/<link rel="canonical"[^>]*>\n<link rel="alternate"[^>]*>\n<link rel="alternate"[^>]*>\n<link rel="alternate"[^>]*>\n/, '');
  out.set('404.html', html);
}

// Old URLs from the previous site keep working.
const LEGACY = {
  'index.html': null,
  'about.html': '/about/',
  'history.html': '/about/',
  'members.html': '/team/',
  'member-details.html': '/team/',
  'projects.html': '/projects/',
  'trainings.html': '/activities/',
  'events.html': '/activities/',
  'news.html': '/activities/',
  'announcements.html': '/activities/',
  'faq.html': '/contact/',
  'resources.html': '/open-source/',
  'login.html': '/',
};
function legacyRedirects() {
  for (const [file, to] of Object.entries(LEGACY)) {
    if (!to) continue;
    out.set(file, `<!doctype html>
<html lang="ar-EG" dir="rtl"><head><meta charset="utf-8"><title>${esc(t(ui.siteName, 'ar'))}</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${abs(to)}">
<meta http-equiv="refresh" content="0; url=${to}"></head>
<body><p><a href="${to}">${abs(to)}</a></p></body></html>
`);
  }
}

function sitemap() {
  const paths = ['/', '/projects/', ...sortedProjects.map((p) => `/projects/${p.slug}/`), '/research/', ...sortedResearch.map((r) => `/research/${r.slug}/`), '/open-source/', '/activities/', '/team/', '/about/', '/contact/'];
  const urls = paths.flatMap((p) => LANGS.map((lang) => `  <url>
    <loc>${abs(href(lang, p))}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${abs(href('ar', p))}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(href('en', p))}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(href('ar', p))}"/>
  </url>`));
  out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
}

// ---------------------------------------------------------------- run
for (const lang of LANGS) {
  home(lang);
  projectsIndex(lang);
  sortedProjects.forEach((p, i) => projectPage(p, i, lang));
  researchIndex(lang);
  sortedResearch.forEach((r) => researchPage(r, lang));
  openSource(lang);
  activitiesPage(lang);
  teamPage(lang);
  aboutPage(lang);
  contactPage(lang);
}
notFound();
legacyRedirects();
sitemap();

// Remove files written by the previous run that are no longer generated, then write.
const MANIFEST = join(ROOT, 'tools/generated.txt');
const previous = existsSync(MANIFEST) ? readFileSync(MANIFEST, 'utf8').split('\n').filter(Boolean) : [];
for (const f of previous) if (!out.has(f) && existsSync(join(ROOT, f))) rmSync(join(ROOT, f));
for (const [file, html] of out) {
  const full = join(ROOT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
}
writeFileSync(MANIFEST, `${[...out.keys()].sort().join('\n')}\n`);
if (warn.length) console.warn(warn.map((w) => `! ${w}`).join('\n'));
console.log(`✓ wrote ${out.size} files (${projects.length} projects, ${research.length} papers, ${people.length} people, ${activities.length} activities)`);
