/**
 * Post-build step: writes small HTML redirect pages into dist/ so that links to
 * the old Jekyll site (e.g. /lcas/module_documentation/04_cropcut.html) keep working.
 * Edit src/data/redirects.json to add more.
 */
import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.BASE_PATH ?? '/lcas-apt').replace(/\/$/, '');
const map = JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8'));
let count = 0;
for (const [from, to] of Object.entries(map)) {
  if (from.startsWith('_')) continue;
  const target = `${BASE}${to}`;
  const out = path.join('dist', from);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>
<link rel="canonical" href="${target}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${target}">
</head><body><p>This page has moved to <a href="${target}">${target}</a>.</p><script>location.replace(${JSON.stringify(target)} + location.hash)</script></body></html>`);
  count++;
}
console.log(`[redirects] wrote ${count} legacy redirects`);
