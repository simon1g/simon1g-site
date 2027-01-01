import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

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
  '/': { title: 'simon1g', description: 'Personal website of mine! (simon1g) :D' },
  '/pixelart': { title: 'Pixel Art | simon1g', description: 'pixel art by me' },
  '/photography': { title: 'Photography | simon1g', description: 'photography done by me' },
  '/astropics': { title: 'Astrophotography | simon1g', description: 'astrophotography shoot by me :O' },
  '/about': { title: 'About | simon1g', description: 'about simon1g aka me :p' },
  '/about/games': { title: 'Games i play', description: 'games i play' },
  '/guestbook': { title: 'Guestbook! | simon1g', description: 'leave a message in simon1g’s guestbook :>', noindex: true },
  '/privacy': { title: 'Privacy Policy | simon1g', description: 'privacy policy (booring)' },
  '/send-message': { title: 'Send a message | simon1g', description: 'contact me the simon1g', noindex: true },
  '/404': { title: 'Page not found', description: 'the requested page could not be found (???)', noindex: true, notFound: true },
};

const sitemapSources = {
  '/': ['src/pages/Home.jsx', 'src/locales/en/home.json', 'src/locales/pl/home.json'],
  '/pixelart': ['src/pages/PixelArt.jsx', 'src/components/ui/Gallery.jsx', 'src/assets/pixelart', 'src/data/galleries/pixelart.js'],
  '/photography': ['src/pages/Photography.jsx', 'src/components/ui/Gallery.jsx', 'src/assets/pics', 'src/data/galleries/pics.js'],
  '/astropics': ['src/pages/Astrophotography.jsx', 'src/components/ui/Gallery.jsx', 'src/assets/astropics', 'src/data/galleries/astropics.js'],
  '/about': ['src/pages/About.jsx', 'src/locales/en/about.json', 'src/locales/pl/about.json'],
  '/about/games': ['src/pages/Games.jsx', 'src/data/games.json', 'src/locales/en/games.json', 'src/locales/pl/games.json'],
  '/privacy': ['src/pages/Privacy.jsx', 'src/locales/en/privacy.json', 'src/locales/pl/privacy.json'],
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
const ogCacheDir = path.resolve('.cache/og');
const OG_TEMPLATE_VERSION = '1';
const entryFile = fs.readdirSync(serverDir).find((f) => f.startsWith('entry-server.'));
const { render } = await import(pathToFileURL(path.join(serverDir, entryFile)).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const backgroundPath = path.resolve('src/assets/og/og-background.png');
const fontPath = path.resolve('src/assets/og/RobotoMono-Bold.ttf');
const background = fs.readFileSync(backgroundPath);
const fontData = fs.readFileSync(fontPath);
const backgroundHash = createHash('sha256').update(background).digest('hex');
const fontHash = createHash('sha256').update(fontData).digest('hex');
const backgroundSrc = `data:image/png;base64,${background.toString('base64')}`;

async function getOgImage(meta) {
  const cacheKey = createHash('sha256')
    .update(JSON.stringify({
      v: OG_TEMPLATE_VERSION,
      title: meta.title,
      description: meta.description,
      bg: backgroundHash,
      font: fontHash,
    }))
    .digest('hex')
    .slice(0, 24);
  const cachedPath = path.join(ogCacheDir, `${cacheKey}.png`);
  if (fs.existsSync(cachedPath)) {
    return fs.readFileSync(cachedPath);
  }
  const image = await createOgImage(meta);
  fs.mkdirSync(ogCacheDir, { recursive: true });
  fs.writeFileSync(cachedPath, image);
  return image;
}

async function createOgImage(meta) {
  const svg = await satori({
    type: 'div',
    props: {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: 1200,
        height: 630,
        boxSizing: 'border-box',
        padding: 84,
        overflow: 'hidden',
        backgroundColor: '#111',
        fontFamily: 'Roboto Mono',
      },
      children: [
        {
          type: 'img',
          props: {
            src: backgroundSrc,
            width: 1200,
            height: 630,
            style: {
              position: 'absolute',
              inset: 0,
              width: 1200,
              height: 630,
              objectFit: 'cover',
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'center',
              gap: 24,
              zIndex: 1,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    color: '#e01c46',
                    fontSize: 110,
                    lineHeight: 1.08,
                    fontWeight: 700,
                    textShadow: '4px 5px 3px rgba(0, 0, 0, 0.9)',
                  },
                  children: meta.title,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    color: '#fff',
                    fontSize: 44,
                    lineHeight: 1.35,
                    fontWeight: 700,
                    textShadow: '2px 3px 3px rgba(0, 0, 0, 0.9)',
                  },
                  children: meta.description,
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              marginTop: 24,
              zIndex: 1,
              color: '#fff',
              fontSize: 30,
              fontWeight: 700,
              textShadow: '2px 2px 3px rgba(0, 0, 0, 0.9)',
            },
            children: 'simon1g.xyz',
          },
        },
      ],
    },
  }, {
    width: 1200,
    height: 630,
    fonts: [{ name: 'Roboto Mono', data: fontData, weight: 700 }],
  });
  return new Resvg(svg).render().asPng();
}

let failed = 0;
for (const [route, meta] of Object.entries(pages)) {
  try {
    const appHtml = await render(route);
    const pageName = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
    const imagePath = path.join(dist, 'og', `${pageName}.png`);
    const image = await getOgImage(meta);
    fs.mkdirSync(path.dirname(imagePath), { recursive: true });
    fs.writeFileSync(imagePath, image);
    const imageHash = createHash('sha256').update(image).digest('hex').slice(0, 16);
    const imageUrl = `${SITE}/og/${pageName}.png?v=${imageHash}`;
    const url = SITE + (route === '/' ? '/' : `${route}/`);
    const head = [
      meta.notFound ? '' : `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="simon1g" />`,
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      meta.notFound ? '' : `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${imageUrl}" />`,
      `<meta property="og:image:alt" content="${esc(meta.title)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(meta.title)}" />`,
      `<meta name="twitter:description" content="${esc(meta.description)}" />`,
      `<meta name="twitter:image" content="${imageUrl}" />`,
      `<meta name="twitter:image:alt" content="${esc(meta.title)}" />`,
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

const gamesData = fs.readFileSync(path.resolve('src/data/games.json'));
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
fs.cpSync(path.resolve('src/assets/buttons'), path.join(dist, 'buttons'), { recursive: true });