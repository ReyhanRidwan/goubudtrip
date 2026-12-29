import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';
import type { SEOHeadProps } from '../src/components/SEOHead';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHeadReplacement(
  seo: SEOHeadProps,
  preloadImage?: { href: string; mobileHref?: string; srcSet?: string; sizes?: string }
): string {
  const robots = seo.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const ogImage =
    seo.ogImage ||
    'https://res.cloudinary.com/di6ziqvtp/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png';
  const ogType = seo.ogType || 'website';

  const lines: string[] = [];

  if (preloadImage?.mobileHref) {
    lines.push(
      `    <link rel="preload" as="image" fetchpriority="high" media="(max-width: 767px)" href="${escapeHtml(preloadImage.mobileHref)}" />`
    );
    lines.push(
      `    <link rel="preload" as="image" fetchpriority="high" media="(min-width: 768px)" href="${escapeHtml(preloadImage.href)}" />`
    );
  } else if (preloadImage?.href) {
    const srcSetAttr = preloadImage.srcSet
      ? ` imagesrcset="${escapeHtml(preloadImage.srcSet)}"`
      : '';
    const sizesAttr = preloadImage.sizes
      ? ` imagesizes="${escapeHtml(preloadImage.sizes)}"`
      : '';
    lines.push(
      `    <link rel="preload" as="image" fetchpriority="high" href="${escapeHtml(preloadImage.href)}"${srcSetAttr}${sizesAttr} />`
    );
  }

  lines.push(`    <title>${escapeHtml(seo.title)}</title>`);
  lines.push(`    <meta name="description" content="${escapeHtml(seo.description)}" />`);
  if (seo.author) {
    lines.push(`    <meta name="author" content="${escapeHtml(seo.author)}" />`);
  }
  lines.push(`    <meta name="robots" content="${escapeHtml(robots)}" />`);
  if (!seo.noindex) {
    lines.push(`    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`);
  }

  // OpenGraph
  lines.push(`    <meta property="og:type" content="${escapeHtml(ogType)}" />`);
  lines.push(`    <meta property="og:site_name" content="GoUbudTrip" />`);
  lines.push(`    <meta property="og:title" content="${escapeHtml(seo.title)}" />`);
  lines.push(`    <meta property="og:description" content="${escapeHtml(seo.description)}" />`);
  lines.push(`    <meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`);
  lines.push(`    <meta property="og:image" content="${escapeHtml(ogImage)}" />`);

  // Twitter / X Card
  lines.push(`    <meta name="twitter:card" content="summary_large_image" />`);
  lines.push(`    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />`);
  lines.push(`    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />`);
  lines.push(`    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`);

  // Route-specific JSON-LD schemas
  if (seo.schemas && seo.schemas.length > 0) {
    for (const schema of seo.schemas) {
      lines.push(
        `    <script type="application/ld+json" data-route-schema="true">${JSON.stringify(schema)}</script>`
      );
    }
  }

  return lines.join('\n');
}

function injectIntoTemplate(
  template: string,
  appHtml: string,
  seo: SEOHeadProps,
  preloadImage?: { href: string; mobileHref?: string; srcSet?: string; sizes?: string }
): string {
  // Strip any head-level tags React 19 might emit inline inside the root stream
  const cleanedAppHtml = appHtml
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+[^>]*(?:name|property)=["'](?:description|author|robots|og:[^"']+|twitter:[^"']+)["'][^>]*\/?>/gi, '')
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/gi, '')
    .replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');

  // Strip base template's default preload, title, description, robots, canonical, OG, Twitter tags
  // while keeping TravelAgency JSON-LD and favicon/fonts/module scripts intact.
  let html = template
    .replace(/<link\s+rel="preload"[^>]*as="image"[^>]*\/?>\s*/gi, '')
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|robots)"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<!--\s*OpenGraph[\s\S]*?-->\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi, '')
    .replace(/<!--\s*Twitter[\s\S]*?-->\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi, '');

  const routeHead = buildRouteHeadReplacement(seo, preloadImage);
  html = html.replace('</head>', `${routeHead}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${cleanedAppHtml}</div>`);

  return html;
}

async function inlineLocalStylesheets(html: string, distDir: string): Promise<string> {
  const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi;
  const matches = [...html.matchAll(linkRegex)];
  let result = html;

  for (const match of matches) {
    const tag = match[0];
    const hrefMatch = tag.match(/href=["'](\/assets\/[^"']+\.css)["']/i);
    if (!hrefMatch) continue;

    const relPath = hrefMatch[1].replace(/^\/+/, '');
    const cssPath = path.join(distDir, relPath);
    try {
      const cssContent = await fs.readFile(cssPath, 'utf8');
      const safeCss = cssContent.replace(/<\/style>/gi, '<\\/style>');
      result = result.replace(tag, `<style data-inlined-href="${escapeHtml(hrefMatch[1])}">${safeCss}</style>`);
    } catch {
      // Keep external <link> if asset file cannot be read
    }
  }

  return result;
}

async function main() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const templatePath = path.join(distDir, 'index.html');
  const rawTemplate = await fs.readFile(templatePath, 'utf8');
  const template = await inlineLocalStylesheets(rawTemplate, distDir);

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const entryServer = await vite.ssrLoadModule('/src/entry-server.tsx');
    const routes: string[] = entryServer.getAllPrerenderRoutes();

    for (const routePath of routes) {
      const { appHtml, seo, preloadImage } = await entryServer.renderRoute(routePath);
      const finalHtml = injectIntoTemplate(template, appHtml, seo, preloadImage);

      if (routePath === '/') {
        await fs.writeFile(path.join(distDir, 'index.html'), finalHtml, 'utf8');
      } else {
        const cleanName = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
        const outPath = path.join(distDir, `${cleanName}.html`);
        await fs.mkdir(path.dirname(outPath), { recursive: true });
        await fs.writeFile(outPath, finalHtml, 'utf8');
      }
    }

    console.log(`Prerendered ${routes.length} static HTML routes into dist/`);
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
