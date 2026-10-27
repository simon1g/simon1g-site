import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'

const privacySources = [
  'PRIVACY_POLICY_EN.md',
  'POLITYKA_PRYWATNOSCI_PL.md',
  'src/locales/en/translation.json',
  'src/locales/pl/translation.json',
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
const formatPrivacyDate = (locale) => new Intl.DateTimeFormat(locale, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(privacyDate);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __PRIVACY_LAST_UPDATED_EN__: JSON.stringify(formatPrivacyDate('en-GB')),
    __PRIVACY_LAST_UPDATED_PL__: JSON.stringify(formatPrivacyDate('pl-PL')),
  },
})
