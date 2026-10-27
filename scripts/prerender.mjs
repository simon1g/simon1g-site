import fs from 'node:fs';
import path from 'node:path';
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
  '/games': { title: 'Games | simon1g', description: 'Games by simon1g.' },
  '/privacy': { title: 'Privacy Policy | simon1g', description: 'Privacy policy of simon1g.xyz.' },
  '/send-message': { title: 'Send a message | simon1g', description: 'Contact simon1g.', noindex: true },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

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
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="simon1g" />`,
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      meta.noindex ? `<meta name="robots" content="noindex" />` : '',
    ].filter(Boolean).join('\n  ');

    const html = template
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(meta.description)}" />`)
      .replace('</head>', () => `  ${head}\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

    const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    console.log(`prerendered ${route}`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${route}: ${err?.message || err}`);
  }
}
if (failed) console.warn(`${failed} route(s) were skipped and still serve the normal SPA shell.`);

const gamesData = fs.readFileSync(path.resolve('src/games.json'));
const gamesOutput = path.join(dist, 'data', 'games.json');
fs.mkdirSync(path.dirname(gamesOutput), { recursive: true });
fs.writeFileSync(gamesOutput, gamesData);