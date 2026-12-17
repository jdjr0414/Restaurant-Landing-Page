/**
 * Writes scripts/route-lastmod.json: the last real edit date (YYYY-MM-DD) of each route page,
 * taken from git history. generate-sitemap.mjs uses it so a route's sitemap <lastmod> is the date
 * its content last changed, not the build date.
 *
 * Run locally (needs full git history) after editing route pages, and commit the JSON:
 *   node scripts/build-route-lastmod.mjs
 *
 * - Component routes in src/App.tsx: last commit touching the page file.
 * - Pillar/topic pages (one block each in src/data/pillarPages.tsx / topicPages.tsx): newest
 *   commit among the block's own lines (git blame), so editing one page does not re-date the rest.
 * Pages whose HTML carries a JSON-LD dateModified use the later of the two dates (see generator).
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { execFileSync } from 'child_process';
import { join } from 'path';
import { fileURLToPath } from 'url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const day = (sec) => new Date(Number(sec) * 1000).toISOString().slice(0, 10);

if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
  console.error('Shallow clone: git dates would be wrong. Run with full history.');
  process.exit(1);
}

const out = {};

// Component routes.
const app = readFileSync(join(root, 'src', 'App.tsx'), 'utf8');
const imports = Object.fromEntries(
  [...app.matchAll(/const (\w+) = lazy\(\(\) =>\s*import\('\.\/([^']+)'\)/g)].map((m) => [m[1], m[2]])
);
for (const [, path, comp] of app.matchAll(/<Route path="(\/[^"]*)" element=\{<(\w+) \/>\}/g)) {
  const rel = imports[comp];
  if (!rel) continue;
  const file = ['.tsx', '.ts'].map((e) => join('src', rel + e)).find((f) => existsSync(join(root, f)));
  if (!file) continue;
  const sec = git('log', '-1', '--format=%ct', '--', file).trim();
  if (sec) out[path] = day(sec);
}

// Pillar/topic blocks.
for (const file of ['src/data/pillarPages.tsx', 'src/data/topicPages.tsx']) {
  const lines = readFileSync(join(root, file), 'utf8').split('\n');
  const starts = [];
  lines.forEach((l, i) => {
    const m = l.match(/^    path: '(\/[^']+)',/);
    if (m && /^  \{\s*$/.test(lines[i - 1] || '')) starts.push({ path: m[1], from: i }); // block opens on line i-1
  });
  // Commit time per line from blame.
  const times = [];
  let cur = null;
  const commitTime = {};
  for (const l of git('blame', '--line-porcelain', '--', file).split('\n')) {
    const h = l.match(/^([0-9a-f]{40}) \d+ (\d+)/);
    if (h) { cur = h[1]; continue; }
    const t = l.match(/^committer-time (\d+)/);
    if (t) { commitTime[cur] = Number(t[1]); continue; }
    if (l.startsWith('\t')) times.push(commitTime[cur]);
  }
  starts.forEach((s, k) => {
    const end = k + 1 < starts.length ? starts[k + 1].from - 1 : lines.length;
    const newest = Math.max(...times.slice(s.from - 1, end));
    out[s.path] = day(newest);
  });
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(join(root, 'scripts', 'route-lastmod.json'), JSON.stringify(sorted, null, 2) + '\n');
console.log('Wrote ' + Object.keys(sorted).length + ' route dates to scripts/route-lastmod.json');
