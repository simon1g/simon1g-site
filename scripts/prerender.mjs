import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

// --- atrapa przeglądarki ---
const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', {
  url: 'https://simon1g.xyz/',
  pretendToBeVisual: true,
});
const { window } = dom;
window.matchMedia ??= () => ({
  matches: false,
  addEventListener() {}, removeEventListener() {},
  addListener() {}, removeListener() {},
});
for (const Name of ['IntersectionObserver', 'ResizeObserver']) {
  window[Name] ??= class { observe() {} unobserve() {} disconnect() {} };
}
for (const key of Object.getOwnPropertyNames(window)) {
  if (!(key in globalThis)) {
    Object.defineProperty(globalThis, key, { configurable: true, get: () => window[key] });
  }
}

// --- podstrony: tytuły i opisy (edytuj do woli) ---
const SITE = 'https://simon1g.xyz';
const pages = {
  '/': { title: 'simon1g', description: 'Personal website of simon1g filled with my interests and about me' },
  '/pixelart': { title: 'Pixel Art | simon1g', description: 'Pixel art by simon1g: night scenes, cityscapes, landscapes and characters.' },
  '/photography': { title: 'Photography | simon1g', description: 'Photography by simon1g: landscapes, skies and nature.' },
  '/astropics': { title: 'Astrophotography | simon1g', description: 'Astrophotography by simon1g: night sky and deep space photos.' },
  '/about': { title: 'About | simon1g', description: 'About simon1g: interests, projects and background.' },
  '/about/games': { title: 'Games | simon1g', description: 'Games by simon1g.' },
  '/guestbook': { title: 'Guestbook | simon1g', description: 'Leave a message in simon1g’s guestbook.', noindex: true },
  '/privacy': { title: 'Privacy Policy | simon1g', description: 'Privacy policy of simon1g.xyz.' },
  '/send-message': { title: 'Send a message | simon1g', description: 'Contact simon1g.', noindex: true },
  '/404': { title: 'Page not found | simon1g', description: 'The requested page could not be found.', noindex: true, notFound: true },
};

const sitemapSources = {
  '/': ['src/components/Home.jsx', 'src/locales/en/home.json', 'src/locales/pl/home.json'],
  '/pixelart': ['src/components/PixelArt.jsx', 'src/components/Gallery.jsx', 'src/assets/pixelart', 'src/hooks/useGallery.js'],
  '/photography': ['src/components/Photography.jsx', 'src/components/Gallery.jsx', 'src/assets/pics', 'src/hooks/useGallery.js'],
  '/astropics': ['src/components/Astrophotography.jsx', 'src/components/Gallery.jsx', 'src/assets/astropics', 'src/hooks/useGallery.js'],
  '/about': ['src/components/About.jsx', 'src/locales/en/about.json', 'src/locales/pl/about.json'],
  '/about/games': ['src/components/Games.jsx', 'src/games.json', 'src/locales/en/games.json', 'src/locales/pl/games.json'],
  '/privacy': ['src/components/Privacy.jsx', 'src/locales/en/privacy.json', 'src/locales/pl/privacy.json'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function getLastmod(paths, previousLastmod) {
  const validPreviousLastmod = /^\d{4}-\d{2}-\d{2}$/.test(previousLastmod)
    ? previousLastmod
    : null;
  try {
    const committedDate = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(committedDate)) return committedDate;
  } catch {}

  return validPreviousLastmod || new Date().toISOString().slice(0, 10);
}

const dist = path.resolve('dist');
const serverDir = path.resolve('dist-server');
const entryFile = fs.readdirSync(serverDir).find((f) => f.startsWith('entry-server.'));
const { render } = await import(pathToFileURL(path.join(serverDir, entryFile)).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

let failed = 0;
for (const [route, meta] of Object.entries(pages)) {
  try {
    const appHtml = await render(route);
    const url = SITE + (route === '/' ? '/' : `${route}/`);
    const head = [
      meta.notFound ? '' : `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="simon1g" />`,
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      meta.notFound ? '' : `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE}/og.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="theme-color" content="#e01c46" id="theme-color-meta" />`,
      meta.noindex ? `<meta name="robots" content="noindex" />` : '',
    ].filter(Boolean).join('\n  ');

    const html = template
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(meta.description)}" />`)
      .replace(/<meta name="theme-color"[^>]*>/, '')
      .replace('</head>', () => `  ${head}\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

    const out = meta.notFound
      ? path.join(dist, '404.html')
      : route === '/'
        ? path.join(dist, 'index.html')
        : path.join(dist, route, 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    console.log(`prerendered ${route}`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${route}: ${err?.message || err}`);
  }
}
if (failed) {
  console.warn(`${failed} route(s) were skipped and still serve the normal SPA shell.`);
  process.exitCode = 1;
}

const gamesData = fs.readFileSync(path.resolve('src/games.json'));
const gamesOutput = path.join(dist, 'data', 'games.json');
fs.mkdirSync(path.dirname(gamesOutput), { recursive: true });
fs.writeFileSync(gamesOutput, gamesData);

const sitemapPath = path.join(dist, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapPath, 'utf8').replace(/<url>[\s\S]*?<\/url>/g, (entry) => {
  const location = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
  if (!location) return entry;

  const route = new URL(location).pathname.replace(/\/$/, '') || '/';
  const sources = sitemapSources[route];
  if (!sources) return entry;

  const previousLastmod = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
  const lastmod = getLastmod(sources, previousLastmod);
  return entry.replace(/<lastmod>.*?<\/lastmod>/, `<lastmod>${lastmod}</lastmod>`);
});
fs.writeFileSync(sitemapPath, sitemap);
fs.cpSync(path.resolve('src/assets/og'), dist, { recursive: true });