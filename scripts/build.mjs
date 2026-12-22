import { execFileSync } from 'node:child_process';
import path from 'node:path';

const viteCli = path.resolve('node_modules/vite/bin/vite.js');
const env = {
  ...process.env,
  SITE_BUILD_TIMESTAMP: new Date().toISOString(),
};

execFileSync(process.execPath, [viteCli, 'build'], { stdio: 'inherit', env });
execFileSync(process.execPath, [
  viteCli,
  'build',
  '--ssr',
  'src/entry-server.jsx',
  '--outDir',
  'dist-server',
], { stdio: 'inherit', env });
execFileSync(process.execPath, ['scripts/prerender.mjs'], { stdio: 'inherit', env });
