/**
 * PAKET-P8 G6 → PAKET SEO-1. Writes public/sitemap.xml (TR + EN, hreflang tr-TR / en / x-default). Runs before every
 * build (`prebuild`), so a new Bilgi Bankası article (content/{tr,en}/bilgi/*.md) is in the sitemap as soon as it is
 * published. Paths mirror content/locale.ts (plain JS so the script needs no TypeScript runtime).
 *
 * lastmod (SEO-1, Emre 02.12.2026): for each page, the newest `git log -1 --format=%cs -- <file>` over the page's own
 * source files (read-only git). Articles use their own `dateModified`, else `date`. If git or the history is not
 * available (e.g. a shallow clone), <lastmod> is left out for that URL — no invented dates.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://doveify.io';
const HREFLANG = { tr: 'tr-TR', en: 'en' };

function commitDate(files) {
    let newest = '';
    for (const file of files) {
        try {
            const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
            if (out > newest) newest = out;
        } catch {
            /* no git / no history: leave it out */
        }
    }
    return newest || null;
}

const C = 'src/components/HomePageV2/';
const homeSources = (l) => [
    `src/pages/${l === 'tr' ? 'index.tsx' : 'en/index.tsx'}`,
    ...['hero', 'products', 'webFactory', 'transformation', 'ownership', 'why', 'work', 'finalCta', 'meta', 'nav', 'footer'].map((f) => `content/${l}/${f}.ts`),
    ...['index', 'Hero', 'HeroHead', 'Products', 'ProductStageDesktop', 'ProductRailMobile', 'WebFactory', 'Transformation', 'Ownership', 'Why', 'Work', 'FinalCta'].map((f) => `${C}${f}.tsx`)
];

// SEO-2: İSG Uzaktan Eğitim is listed only when ISG_EGITIM_LIVE is true in content/locale.ts.
const isgEgitimLive = /ISG_EGITIM_LIVE: boolean = true/.test(fs.readFileSync(path.join(ROOT, 'content', 'locale.ts'), 'utf8'));

const systems = [
    ...(isgEgitimLive ? [['isg-uzaktan-egitim', 'ohs-online-training']] : []),
    ['clinic-os', 'clinic-os'],
    ['brokers-brain', 'brokers-brain'],
    ['emlak-ofis-paneli', 'real-estate-office-panel'],
    ['osgb-yonetim', 'osgb-management'],
    ['kuru-temizleme', 'dry-cleaning-panel'],
    ['turkisg-ai', 'turkisg-ai']
];

/** [tr path, en path | null, tr sources, en sources] */
const pages = [
    ['/', '/en/', homeSources('tr'), homeSources('en')],
    ...systems.map(([tr, en]) => [
        `/sistemler/${tr}/`,
        `/en/systems/${en}/`,
        [`content/tr/cases/${tr}.ts`, `src/pages/sistemler/${tr}.tsx`, `${C}CasePage.tsx`, 'content/cases.ts', `public/systems/${tr}`],
        [`content/en/cases/${tr}.ts`, `src/pages/en/systems/${en}.tsx`, `${C}CasePage.tsx`, 'content/cases.ts', `public/systems/${tr}`]
    ]),
    [
        '/kendi-yaziliminiz/',
        '/en/your-own-software/',
        ['content/tr/ownSoftware.ts', 'src/pages/kendi-yaziliminiz.tsx', `${C}OwnSoftwarePage.tsx`],
        ['content/en/ownSoftware.ts', 'src/pages/en/your-own-software.tsx', `${C}OwnSoftwarePage.tsx`]
    ],
    [
        '/bilgi-bankasi/',
        '/en/knowledge-base/',
        ['content/kb.ts', 'content/tr/bilgi', 'src/pages/bilgi-bankasi/index.tsx', `${C}KbPages.tsx`],
        ['content/kb.ts', 'content/en/bilgi', 'src/pages/en/knowledge-base/index.tsx', `${C}KbPages.tsx`]
    ],
    [
        '/iletisim/',
        '/en/contact/',
        ['content/tr/contact.ts', 'src/pages/iletisim.tsx', `${C}ContactPage.tsx`, `${C}ContactForm.tsx`],
        ['content/en/contact.ts', 'src/pages/en/contact.tsx', `${C}ContactPage.tsx`, `${C}ContactForm.tsx`]
    ],
    [
        '/gizlilik/',
        '/en/privacy/',
        ['docs/legal/gizlilik-2026-09-04.md', 'src/pages/gizlilik.tsx', `${C}LegalPage.tsx`],
        ['docs/legal/gizlilik-2026-09-04.en.md', 'src/pages/en/privacy.tsx', `${C}LegalPage.tsx`]
    ]
];

function articles(locale) {
    const dir = path.join(ROOT, 'content', locale, 'bilgi');
    if (!fs.existsSync(dir)) return new Map();
    const out = new Map();
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
        const text = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
        const fm = /^---\n([\s\S]*?)\n---/.exec(text);
        const attrs = {};
        (fm ? fm[1] : '').split('\n').forEach((line) => {
            const i = line.indexOf(': ');
            if (i > 0) attrs[line.slice(0, i).trim()] = line.slice(i + 2).trim();
        });
        out.set(attrs.slug || path.basename(file, '.md'), attrs.dateModified || attrs.date || null);
    }
    return out;
}

const urls = [];
function add(loc, trPath, enPath, lastmod) {
    const alts =
        trPath && enPath
            ? [
                  `    <xhtml:link rel="alternate" hreflang="${HREFLANG.tr}" href="${SITE}${trPath}"/>`,
                  `    <xhtml:link rel="alternate" hreflang="${HREFLANG.en}" href="${SITE}${enPath}"/>`,
                  `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${trPath}"/>`
              ]
            : [];
    urls.push(['  <url>', `    <loc>${SITE}${loc}</loc>`, ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []), ...alts, '  </url>'].join('\n'));
}

for (const [trPath, enPath, trSrc, enSrc] of pages) {
    add(trPath, trPath, enPath, commitDate(trSrc));
    add(enPath, trPath, enPath, commitDate(enSrc));
}
const tr = articles('tr');
const en = articles('en');
for (const [slug, date] of tr) {
    const enPath = en.has(slug) ? `/en/knowledge-base/${slug}/` : null;
    add(`/bilgi-bankasi/${slug}/`, `/bilgi-bankasi/${slug}/`, enPath, date);
    if (enPath) add(enPath, `/bilgi-bankasi/${slug}/`, enPath, en.get(slug));
}
for (const [slug, date] of en) if (!tr.has(slug)) add(`/en/knowledge-base/${slug}/`, null, `/en/knowledge-base/${slug}/`, date);

const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- Generated by scripts/sitemap.js (P8 G6 / SEO-1) before every build. Do not edit by hand. -->',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    ''
].join('\n');

fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} URLs`);
