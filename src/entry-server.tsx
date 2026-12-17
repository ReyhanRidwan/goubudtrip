import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { EXPERIENCES, getHeroExperiences } from './data';
import { BLOG_ARTICLES } from './data/articles';
import {
  getExperienceSlug,
  getPageSeoConfig,
  PAGE_PATHS,
  parsePathname,
} from './routes';
import type { SEOHeadProps } from './components/SEOHead';
import { getCloudinarySrcSet, optimizeCloudinaryUrl } from './utils/image';

export interface PrerenderRouteEntry {
  path: string;
  seo: SEOHeadProps;
  preloadImage?: {
    href: string;
    mobileHref?: string;
    srcSet?: string;
    sizes?: string;
  };
}

export function getAllPrerenderRoutes(): string[] {
  const staticRoutes = [
    PAGE_PATHS.home,
    PAGE_PATHS.tours,
    PAGE_PATHS['custom-tour'],
    PAGE_PATHS.about,
    PAGE_PATHS.gallery,
    PAGE_PATHS.whyus,
    PAGE_PATHS.contact,
    PAGE_PATHS.thankyou,
    PAGE_PATHS.blog,
  ];
  const tourRoutes = EXPERIENCES.map((exp) => `/${getExperienceSlug(exp.id)}`);
  const blogRoutes = BLOG_ARTICLES.map((article) => `/blog/${article.slug}`);
  return [...staticRoutes, ...tourRoutes, ...blogRoutes];
}

function getPreloadForRoute(routePath: string): PrerenderRouteEntry['preloadImage'] {
  const parsed = parsePathname(routePath);
  if (parsed.page === 'home') {
    const heroFirst = getHeroExperiences('en')[0];
    const firstImg = heroFirst?.bgImage || heroFirst?.cardImage || EXPERIENCES[0]?.bgImage;
    if (firstImg) {
      return {
        href: optimizeCloudinaryUrl(firstImg, 1280, 'auto', false),
        mobileHref: optimizeCloudinaryUrl(firstImg, 480, 'auto:eco', false),
      };
    }
  }
  if (parsed.page === 'tour-detail' && parsed.experienceId) {
    const exp = EXPERIENCES.find((e) => e.id === parsed.experienceId);
    const heroImg = exp?.images?.[0] || exp?.bgImage || exp?.cardImage;
    if (heroImg) {
      const count = exp?.images?.length || 1;
      const maxW = count === 1 ? 1200 : 960;
      return {
        href: optimizeCloudinaryUrl(heroImg, maxW),
        srcSet: getCloudinarySrcSet(heroImg, count === 1 ? [640, 1024, 1280] : [480, 800, 1024]),
        sizes: count === 1 ? '(max-width: 1280px) 100vw, 1200px' : '(max-width: 768px) 100vw, 58vw',
      };
    }
  }
  return undefined;
}

export async function renderRoute(routePath: string): Promise<{
  appHtml: string;
  seo: SEOHeadProps;
  preloadImage?: PrerenderRouteEntry['preloadImage'];
}> {
  const parsed = parsePathname(routePath);
  const seo = getPageSeoConfig(parsed.page, 'en', parsed.experienceId, parsed.articleSlug);
  const preloadImage = getPreloadForRoute(routePath);

  const appHtml = await new Promise<string>((resolve, reject) => {
    const stream = new PassThrough();
    const chunks: Buffer[] = [];
    stream.on('data', (chunk: Buffer) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    stream.on('error', reject);

    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider>
        <App initialPath={routePath} />
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(stream);
        },
        onError(err) {
          reject(err);
        },
      }
    );

    setTimeout(() => {
      abort();
      reject(new Error(`SSR render timed out for route: ${routePath}`));
    }, 15000);
  });

  return { appHtml, seo, preloadImage };
}
