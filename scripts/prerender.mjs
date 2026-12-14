/**
 * Prerender all routes to static HTML. Run after: vite build && vite build --ssr src/entry-server.tsx
 * Writes dist/<path>/index.html for each path so View Source shows full content.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { pathToFileURL } from 'url';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = join(__dirname, '..');
const distDir = join(root, 'dist');
const siteUrl = process.env.VITE_SITE_URL || 'https://therestaurantownersguide.com';
const defaultOgImage = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80';

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectMeta(template, meta, path, blogTotalPages = 1) {
  const { title, description, canonicalPath } = meta;
  // Full canonical URL: homepage = base URL, others = base + path
  const canonicalUrl = canonicalPath === '/' ? siteUrl : `${siteUrl}${canonicalPath}`;
  const isBlogPost = path.startsWith('/blog/') && path !== '/blog' && !path.match(/^\/blog\/page\/\d+$/);
  const ogType = isBlogPost ? 'article' : 'website';
  const ogImage = meta.image || defaultOgImage;
  const ogImageAlt = 'Restaurant dining and kitchen imagery from The Restaurant Owners Guide';
  let out = template;

  // 1. Replace title
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);

  // 2. Replace meta description (handle both " /> and "/>)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );

  // 2b. Robots meta: noindex for generated-content blog posts AND blog pagination
  // (page 2+), which are navigational and should stay out of the index + sitemap;
  // index,follow for indexable pages.
  // Pair noindex with `follow`, never `nofollow`: these pages stay reachable on
  // purpose. Pagination is the only crawl path to posts not linked from a hub, and
  // pruned posts still link out to the money pages — `nofollow` strands both.
  const isBlogPagination = /^\/blog\/page\/\d+$/.test(path);
  const robotsTag = (meta.noindex || isBlogPagination)
    ? '<meta name="robots" content="noindex, follow" />'
    : '<meta name="robots" content="index, follow" />';
  if (out.includes('name="robots"')) {
    out = out.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, robotsTag);
  } else {
    out = out.replace(
      /(<meta name="description" content="[^"]*" \/>)/,
      `$1\n    ${robotsTag}`
    );
  }

  // 3. Replace or add canonical - always ensure correct value per route
  if (out.includes('rel="canonical"')) {
    out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  } else {
    out = out.replace(
      /(<meta name="description" content="[^"]*" \/>)/,
      `$1\n    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
  }

  // 4. Replace or add Open Graph and Twitter meta - always ensure correct values per route
  let ogTwitterBlock = `
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />
    <meta property="og:site_name" content="The Restaurant Owners Guide" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`;
  if (isBlogPost && meta.datePublished) {
    const modifiedTime = meta.dateModified || meta.datePublished;
    ogTwitterBlock += `
    <meta property="article:published_time" content="${escapeHtml(meta.datePublished)}" />
    <meta property="article:modified_time" content="${escapeHtml(modifiedTime)}" />
    <meta property="article:author" content="The Restaurant Owners Guide" />
    <meta property="article:section" content="Restaurant Cash Flow & Funding" />`;
  }

  // 5. Blog pagination: rel prev/next for SEO
  if (path === '/blog' && blogTotalPages > 1) {
    out = out.replace('</head>', `<link rel="next" href="${escapeHtml(siteUrl + '/blog/page/2')}" />\n  </head>`);
  }
  const blogPageMatch = path.match(/^\/blog\/page\/(\d+)$/);
  if (blogPageMatch) {
    const pageNum = parseInt(blogPageMatch[1], 10);
    const prevPath = pageNum === 2 ? '/blog' : pageNum > 2 ? `/blog/page/${pageNum - 1}` : null;
    const nextPath = pageNum < blogTotalPages ? `/blog/page/${pageNum + 1}` : null;
    const prevNext = [
      prevPath ? `<link rel="prev" href="${escapeHtml(prevPath === '/blog' ? siteUrl + '/blog' : siteUrl + prevPath)}" />` : '',
      nextPath ? `<link rel="next" href="${escapeHtml(siteUrl + nextPath)}" />` : '',
    ].filter(Boolean).join('\n    ');
    if (prevNext) {
      out = out.replace('</head>', `${prevNext}\n  </head>`);
    }
  }

  if (out.includes('og:title')) {
    // Replace existing og:url and og:type (the critical per-page fields)
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${ogType}" />`
    );
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );
  } else {
    out = out.replace('</title>', `</title>${ogTwitterBlock}`);
  }

  return out;
}

async function main() {
  if (!existsSync(distDir)) {
    console.error('dist/ not found. Run: vite build');
    process.exit(1);
  }
  const entryPath = join(distDir, 'entry-server.js');
  if (!existsSync(entryPath)) {
    console.error('dist/entry-server.js not found. Run: vite build --ssr src/entry-server.tsx');
    process.exit(1);
  }

  const templatePath = join(distDir, 'index.html');
  let template = readFileSync(templatePath, 'utf8');

  const { render, getAllPaths, getMeta } = await import(pathToFileURL(entryPath).href);
  const paths = getAllPaths();
  const blogPostCount = paths.filter((p) => p.startsWith('/blog/') && !p.includes('/page/') && p !== '/blog').length;
  const blogTotalPages = Math.max(1, Math.ceil(blogPostCount / 12));

  let written = 0;
  for (const path of paths) {
    const meta = getMeta(path);
    if (!meta) continue;

    const { html } = await render(path);
    let pageHtml = injectMeta(template, meta, path, blogTotalPages);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const filePath = path === '/' ? join(distDir, 'index.html') : join(distDir, path, 'index.html');
    const fileDir = dirname(filePath);
    if (!existsSync(fileDir)) mkdirSync(fileDir, { recursive: true });
    writeFileSync(filePath, pageHtml, 'utf8');
    written++;
  }

  // Emit a flat dist/404.html so Cloudflare Pages (not_found_handling: "404-page")
  // serves a branded, noindex 404 with a real 404 status for unknown URLs.
  const notFoundMeta = getMeta('/404') || {
    title: 'Page Not Found | The Restaurant Owners Guide',
    description: "The page you're looking for could not be found.",
    canonicalPath: '/404',
    noindex: true,
  };
  const { html: notFoundBody } = await render('/404');
  let notFoundHtml = injectMeta(template, notFoundMeta, '/404', blogTotalPages);
  notFoundHtml = notFoundHtml.replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
  writeFileSync(join(distDir, '404.html'), notFoundHtml, 'utf8');

  console.log(`Prerendered ${written} pages to dist/ (+ dist/404.html)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
