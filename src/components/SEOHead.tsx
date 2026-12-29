import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: string;
  author?: string;
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE =
  'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png';

export default function SEOHead({
  title,
  description,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  author,
  noindex = false,
  schemas = [],
}: SEOHeadProps) {
  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // Ensure React 19 hoisted head tags never collide with static <head> tags
  // from index.html or scripts/prerender.ts after hydration or SPA navigation.
  useEffect(() => {
    const head = document.head;

    if (noindex) {
      head.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
    } else if (head.querySelector('link[rel="canonical"][data-seo-managed="true"]')) {
      head
        .querySelectorAll('link[rel="canonical"]:not([data-seo-managed="true"])')
        .forEach((el) => el.remove());
    }

    const dedupeStaticMeta = (selector: string, managedSelector: string) => {
      if (head.querySelector(managedSelector)) {
        head.querySelectorAll(`${selector}:not([data-seo-managed="true"])`).forEach((el) => el.remove());
      }
    };

    dedupeStaticMeta('meta[name="description"]', 'meta[name="description"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="author"]', 'meta[name="author"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="robots"]', 'meta[name="robots"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:type"]', 'meta[property="og:type"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:site_name"]', 'meta[property="og:site_name"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:title"]', 'meta[property="og:title"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:description"]', 'meta[property="og:description"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:url"]', 'meta[property="og:url"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[property="og:image"]', 'meta[property="og:image"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="twitter:card"]', 'meta[name="twitter:card"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="twitter:title"]', 'meta[name="twitter:title"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="twitter:description"]', 'meta[name="twitter:description"][data-seo-managed="true"]');
    dedupeStaticMeta('meta[name="twitter:image"]', 'meta[name="twitter:image"][data-seo-managed="true"]');

    // Remove static prerendered route-level JSON-LD once React-managed schemas are active
    // (preserves the global TravelAgency JSON-LD from index.html which has no data-route-schema)
    head.querySelectorAll('script[type="application/ld+json"][data-route-schema="true"]').forEach((el) => {
      el.remove();
    });
  }, [title, description, canonicalUrl, ogImage, ogType, noindex, schemas]);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} data-seo-managed="true" />
      {author && <meta name="author" content={author} data-seo-managed="true" />}
      <meta name="robots" content={robotsContent} data-seo-managed="true" />
      {!noindex && <link rel="canonical" href={canonicalUrl} data-seo-managed="true" />}

      {/* OpenGraph Metadata */}
      <meta property="og:type" content={ogType} data-seo-managed="true" />
      <meta property="og:site_name" content="GoUbudTrip" data-seo-managed="true" />
      <meta property="og:title" content={title} data-seo-managed="true" />
      <meta property="og:description" content={description} data-seo-managed="true" />
      <meta property="og:url" content={canonicalUrl} data-seo-managed="true" />
      <meta property="og:image" content={ogImage} data-seo-managed="true" />

      {/* Twitter Card Metadata */}
      <meta name="twitter:card" content="summary_large_image" data-seo-managed="true" />
      <meta name="twitter:title" content={title} data-seo-managed="true" />
      <meta name="twitter:description" content={description} data-seo-managed="true" />
      <meta name="twitter:image" content={ogImage} data-seo-managed="true" />

      {/* Dynamic Page-Specific JSON-LD Structured Data */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" data-seo-managed="true">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
