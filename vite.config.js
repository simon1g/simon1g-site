import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const BUTTON_MIME_TYPES = {
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function serveButtonsInDev() {
  const buttonsDir = path.resolve('src/assets/buttons');
  return {
    name: 'serve-buttons-in-dev',
    configureServer(server) {
      server.middlewares.use('/buttons', (req, res, next) => {
        const requestPath = decodeURIComponent((req.url || '/').split('?')[0]);
        const filePath = path.resolve(buttonsDir, `.${requestPath}`);
        if (!filePath.startsWith(buttonsDir + path.sep) || !fs.existsSync(filePath)) {
          return next();
        }
        const ext = path.extname(filePath).toLowerCase();
        res.setHeader('Content-Type', BUTTON_MIME_TYPES[ext] || 'application/octet-stream');
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

const privacySources = [
  'src/locales/en/privacy.json',
  'src/locales/pl/privacy.json',
];

function getPrivacyLastUpdated() {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const changes = execFileSync('git', ['status', '--porcelain', '--', ...privacySources], { encoding: 'utf8' }).trim();
    if (changes) return today;

    const committedDate = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...privacySources], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(committedDate) ? committedDate : today;
  } catch {
    return today;
  }
}

const privacyDate = new Date(`${getPrivacyLastUpdated()}T00:00:00Z`);
const buildDate = new Date(process.env.SITE_BUILD_TIMESTAMP || Date.now());
const formatPrivacyDate = (locale) => new Intl.DateTimeFormat(locale, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(privacyDate);
const formatBuildDate = (locale) => new Intl.DateTimeFormat(locale, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZoneName: 'short',
  timeZone: 'Europe/Warsaw',
}).format(buildDate);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveButtonsInDev()],
  define: {
    __PRIVACY_LAST_UPDATED_EN__: JSON.stringify(formatPrivacyDate('en-GB')),
    __PRIVACY_LAST_UPDATED_PL__: JSON.stringify(formatPrivacyDate('pl-PL')),
    __BUILD_DATE_EN__: JSON.stringify(formatBuildDate('en-GB')),
    __BUILD_DATE_PL__: JSON.stringify(formatBuildDate('pl-PL')),
  },
})
