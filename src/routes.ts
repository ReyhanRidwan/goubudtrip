import { EXPERIENCES, FAQS } from './data';
import { BLOG_ARTICLES, BlogArticle, getBlogArticleBySlug } from './data/articles';
import { Language } from './i18n';
import type { SEOHeadProps } from './components/SEOHead';
import { optimizeCloudinaryUrl } from './utils/image';

export const SITE_URL = 'https://goubudtrip.com';

function truncateMetaDescription(raw: string, maxLength = 148): string {
  const text = raw.trim();
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}...`;
}

export type AppPage =
  | 'home'
  | 'tours'
  | 'custom-tour'
  | 'tour-detail'
  | 'about'
  | 'gallery'
  | 'whyus'
  | 'contact'
  | 'thankyou'
  | 'blog'
  | 'blog-detail'
  | 'not-found';

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const PAGE_PATHS: Record<Exclude<AppPage, 'tour-detail' | 'blog-detail' | 'not-found'>, string> = {
  home: '/',
  tours: '/paket-tour',
  'custom-tour': '/custom-tour',
  about: '/tentang-kami',
  gallery: '/galeri',
  whyus: '/keunggulan',
  contact: '/kontak',
  thankyou: '/terima-kasih',
  blog: '/blog',
};

export function getExperienceSlug(experienceId: string): string {
  const exp = EXPERIENCES.find((e) => e.id === experienceId);
  return exp ? slugifyTitle(exp.title) : slugifyTitle(experienceId);
}

export function getPathForRoute(page: AppPage, itemId?: string): string {
  if (page === 'not-found') {
    return typeof window !== 'undefined' ? window.location.pathname : '/404';
  }
  if (page === 'tour-detail' && itemId) {
    return `/${getExperienceSlug(itemId)}`;
  }
  if (page === 'blog-detail') {
    return itemId ? `/blog/${itemId}` : '/blog';
  }
  return PAGE_PATHS[page === 'tour-detail' ? 'tours' : page];
}

export function parsePathname(pathname: string): {
  page: AppPage;
  experienceId?: string;
  articleSlug?: string;
} {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';

  if (clean === '/' || clean === '/home' || clean === '/beranda') {
    return { page: 'home' };
  }
  if (
    clean === '/paket-tour' ||
    clean === '/pakettour' ||
    clean === '/tours' ||
    clean === '/tour-packages' ||
    clean === '/packages'
  ) {
    return { page: 'tours' };
  }
  if (
    clean === '/custom-tour' ||
    clean === '/customize-tour' ||
    clean === '/custom-paket'
  ) {
    return { page: 'custom-tour' };
  }
  if (clean === '/tentang-kami' || clean === '/about') {
    return { page: 'about' };
  }
  if (clean === '/galeri' || clean === '/gallery') {
    return { page: 'gallery' };
  }
  if (clean === '/keunggulan' || clean === '/why-us' || clean === '/whyus') {
    return { page: 'whyus' };
  }
  if (clean === '/kontak' || clean === '/contact') {
    return { page: 'contact' };
  }
  if (clean === '/terima-kasih' || clean === '/thank-you' || clean === '/thankyou') {
    return { page: 'thankyou' };
  }
  if (clean === '/blog') {
    return { page: 'blog' };
  }
  if (clean.startsWith('/blog/')) {
    const blogSlug = clean.slice('/blog/'.length);
    const matchedArticle = getBlogArticleBySlug(blogSlug);
    return matchedArticle
      ? { page: 'blog-detail', articleSlug: matchedArticle.slug }
      : { page: 'not-found' };
  }

  // Match tour detail by title slug, ID, /paket-tour/:slug, /tour/:slug, or /pakettour1..15
  const segment = clean
    .replace(/^\/(?:paket-tour|tours|tour|paket)\//, '')
    .replace(/^\//, '');

  const matched = EXPERIENCES.find(
    (exp) => slugifyTitle(exp.title) === segment || exp.id.toLowerCase() === segment
  );
  if (matched) {
    return { page: 'tour-detail', experienceId: matched.id };
  }

  const numMatch = segment.match(/^pakettour(\d+)$/);
  if (numMatch) {
    const idx = parseInt(numMatch[1], 10) - 1;
    if (idx >= 0 && idx < EXPERIENCES.length) {
      return { page: 'tour-detail', experienceId: EXPERIENCES[idx].id };
    }
  }

  return { page: 'not-found' };
}

function buildFaqSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildTouristTripSchema(exp: (typeof EXPERIENCES)[number], canonicalUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['Product', 'TouristTrip'],
    name: exp.title,
    description: exp.shortDesc,
    sku: exp.id,
    url: canonicalUrl,
    image: exp.images && exp.images.length > 0 ? exp.images : [exp.cardImage],
    brand: {
      '@type': 'Brand',
      name: 'GoUbudTrip',
    },
    touristType: ['Couples', 'Families', 'Solo Travelers', 'Cultural Explorers'],
    provider: {
      '@type': 'TravelAgency',
      name: 'GoUbudTrip',
      url: SITE_URL,
      telephone: '+62 877-6102-2499',
      email: 'goubudtrip@gmail.com',
      image:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jalan Raya Ubud No. 88',
        addressLocality: 'Ubud',
        addressRegion: 'Bali',
        postalCode: '80571',
        addressCountry: 'ID',
      },
    },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: exp.itinerary.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.title,
        description: item.desc,
      })),
    },
    offers: {
      '@type': 'Offer',
      price: String(exp.pricePerPerson),
      priceCurrency: exp.currency || 'USD',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: exp.rating.toFixed(1),
      reviewCount: String(exp.reviewCount),
      bestRating: '5',
      worstRating: '1',
    },
  };
}

function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
      .filter((item) => item.name.trim().length > 0 && item.url.trim().length > 0)
      .map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name.trim(),
        item: item.url.trim(),
      })),
  };
}

function buildBlogPostingSchema(
  article: BlogArticle,
  canonicalUrl: string,
  lang: Language
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: lang === 'en' ? article.title : article.titleId,
    description: lang === 'en' ? article.metaDescription : article.metaDescriptionId,
    image: [article.image],
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Organization',
      name: article.author,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'TravelAgency',
      name: 'GoUbudTrip',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795085329/5ca8edac-43fa-4c98-a93b-9a71206f2a23.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    url: canonicalUrl,
  };
}

export const TOUR_SEO_OVERRIDES: Record<string, { title?: string; description: string }> = {
  'half-day-bali-temple-waterfall-terraces': {
    title: 'Ubud Half Day Tour & Bali Day Tour Highlights | GoUbudTrip',
    description:
      'Short on time? Join our private Ubud half day tour visiting a 944 AD village temple, Tegenungan Waterfall & Tegalalang Rice Terraces. Private car included.',
  },
  'snorkeling-waterfall': {
    description:
      'Snorkel Blue Lagoon & Jepun reefs in East Bali, enjoy a local lunch, and visit Kanto Lampo & Tibumana Waterfalls with a private AC car and driver.',
  },
  'cooking-class-massage': {
    description:
      'Shop an Ubud morning market, cook authentic Balinese dishes in a local home, savor your feast, and relax with a 1-hour spa massage. Private car included.',
  },
  'batur-sunrise-tegalalang': {
    description:
      'Trek Mount Batur for sunrise with a private guide, enjoy crater-rim breakfast, and unwind at Tegalalang Rice Terraces with private hotel pickup included.',
  },
  'ubud-waterfalls-monkey-market': {
    title: 'Bali Waterfall Tour: Ubud Waterfalls, Monkey Forest & Market',
    description:
      'Experience a private Bali waterfall tour in Ubud. Visit Tibumana & Kanto Lampo waterfalls, Tegalalang Rice Terrace, Sacred Monkey Forest & Ubud Art Market.',
  },
  'nungnung-sangeh-taman-ayun': {
    description:
      'Visit the 70-metre Nungnung Waterfall, meet friendly macaques at Sangeh Monkey Forest, and explore Taman Ayun Royal Temple with a private driver.',
  },
  'bali-swing-spa-transport': {
    description:
      'Fly above Ubud jungle & rice terraces on Bali’s iconic swings, enjoy lunch, and unwind with a 1-hour Balinese spa massage. Private AC transport included.',
  },
  'aling-aling-handara-lunch': {
    description:
      'Cliff-jump and slide at Aling-Aling & Kroya Waterfalls, pose at Handara Gate, and visit a coffee plantation with private AC car and driver.',
  },
  'ubud-iconic-tirta-empul-swing': {
    description:
      'Explore Sacred Monkey Forest, Ubud Royal Palace, Tegalalang Rice Terrace & Jungle Swing, plus Tirta Empul purification with a private local host.',
  },
  'water-sports-uluwatu-temple': {
    description:
      'Enjoy Tanjung Benoa water sports—jet ski, parasailing & banana boat—then watch ocean views at cliffside Uluwatu Temple with private AC car pickup.',
  },
  'bali-atv-quad-lunch-spa': {
    description:
      'Ride a guided 2-hour ATV quad bike through Ubud villages and jungle trails, enjoy a buffet lunch, and relax with a 1-hour Balinese spa massage.',
  },
  'white-water-rafting-monkey-forest': {
    description:
      'Raft 2 hours down Ubud’s scenic Ayung River past waterfalls, enjoy a rice-field buffet lunch, and explore Sacred Monkey Forest with private transfers.',
  },
  'ubud-atv-jungle-mud-track': {
    description:
      'Conquer Bali’s longest ATV trail through Ubud bamboo forests, a 45-degree valley slope, village tracks, and epic mud splashes with private pickup.',
  },
  'ubud-jungle-swing-photo-adventure': {
    description:
      'Soar 200 meters above Tegallalang’s emerald canopy with 5 swing types, 2 cute nests, a scenic rice paddy stone, and full AC hotel pickup & drop-off.',
  },
  'ubud-jungle-buggy-adventure': {
    description:
      'Drive Polaris Buggies across a private 4.5km Ubud jungle circuit (3 laps) with entry tickets, safety gear, and private AC hotel transfers included.',
  },
  'ubud-ultimate-culture-crafts-cascades': {
    description:
      'Spend 8 hours with a local host visiting Tegenungan Waterfall, Celuk silver village, Goa Gajah, Monkey Forest & Tegalalang Rice Terraces. Private car.',
  },
  'nusa-penida-day-tour': {
    description:
      'Explore West & East Nusa Penida in one private day trip—Broken Beach, Angel’s Billabong, Kelingking & Diamond Beach—with fast boat & lunch included.',
  },
};

export function getDocumentTitle(
  page: AppPage,
  lang: Language,
  experienceId?: string,
  articleSlug?: string
): string {
  return getPageSeoConfig(page, lang, experienceId, articleSlug).title;
}

export function getPageSeoConfig(
  page: AppPage,
  lang: Language,
  experienceId?: string,
  articleSlug?: string
): SEOHeadProps {
  if (page === 'blog-detail' && articleSlug) {
    const article = getBlogArticleBySlug(articleSlug);
    if (article) {
      const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
      return {
        title: lang === 'en' ? (article.seoTitle || article.title) : (article.seoTitle && article.titleId === article.title ? article.seoTitle : article.titleId),
        description: lang === 'en' ? article.metaDescription : article.metaDescriptionId,
        canonicalUrl,
        ogImage: optimizeCloudinaryUrl(article.image, 1200),
        ogType: 'article',
        author: article.author,
        schemas: [
          buildBlogPostingSchema(article, canonicalUrl, lang),
          buildBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Travel Journal', url: `${SITE_URL}/blog` },
            { name: lang === 'en' ? article.title : article.titleId, url: canonicalUrl },
          ]),
        ],
      };
    }
  }

  if (page === 'tour-detail' && experienceId) {
    const exp = EXPERIENCES.find((e) => e.id === experienceId);
    if (exp) {
      const slug = getExperienceSlug(exp.id);
      const canonicalUrl = `${SITE_URL}/${slug}`;
      const override = TOUR_SEO_OVERRIDES[exp.id];
      const title = override?.title ?? `${exp.title} — GoUbudTrip`;
      const description = override?.description ?? truncateMetaDescription(exp.shortDesc, 148);

      return {
        title,
        description,
        canonicalUrl,
        ogImage: optimizeCloudinaryUrl(exp.cardImage || exp.bgImage, 1200),
        ogType: 'product',
        schemas: [
          buildTouristTripSchema(exp, canonicalUrl),
          buildBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Tour Packages', url: `${SITE_URL}/paket-tour` },
            { name: exp.title, url: canonicalUrl },
          ]),
        ],
      };
    }
  }

  const defaultSocialImage = optimizeCloudinaryUrl(
    'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png',
    1200
  );

  const seoMap: Record<Exclude<AppPage, 'tour-detail' | 'blog-detail'>, SEOHeadProps> = {
    home: {
      title: 'Ubud Day Tours & Private Bali Trips | GoUbudTrip Local Host',
      description:
        'Book private Ubud day tours with local Balinese hosts. Explore Ubud temples, waterfalls, rice terraces & custom day trips with a private AC car and driver.',
      canonicalUrl: `${SITE_URL}/`,
      ogImage: defaultSocialImage,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'GoUbudTrip',
          alternateName: ['Go Ubud Trip', 'goubudtrip', 'goubudtrip.com'],
          url: SITE_URL,
        },
        buildFaqSchema(),
      ],
    },
    tours: {
      title: 'Ubud Tour Packages & Bali Day Trips — GoUbudTrip',
      description:
        'Browse 17 private Bali & Ubud tour packages with transparent USD pricing—waterfalls, Mount Batur sunrise, ATV, rafting, and Nusa Penida.',
      canonicalUrl: `${SITE_URL}/paket-tour`,
      ogImage: defaultSocialImage,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'GoUbudTrip Private Bali & Ubud Tour Packages',
          url: `${SITE_URL}/paket-tour`,
          numberOfItems: EXPERIENCES.length,
          itemListElement: EXPERIENCES.map((exp, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: exp.title,
            url: `${SITE_URL}/${getExperienceSlug(exp.id)}`,
          })),
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Tour Packages', url: `${SITE_URL}/paket-tour` },
        ]),
      ],
    },
    'custom-tour': {
      title: 'Private Ubud Custom Day Trip for Families & Groups | GoUbudTrip',
      description:
        'Design your private Ubud custom day trip for families and small groups. Flexible pickup from Seminyak, Nusa Dua, Canggu & Ubud with private car & driver.',
      canonicalUrl: `${SITE_URL}/custom-tour`,
      ogImage: defaultSocialImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Customize Tour', url: `${SITE_URL}/custom-tour` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Can we book Ubud tours from Seminyak, Canggu, or Nusa Dua?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. All private custom tours include hotel or villa pickup and drop-off from Ubud, Seminyak, Canggu, Kuta, Sanur, and day trips from Nusa Dua to Ubud.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is this private Ubud custom day trip suitable for families and small groups?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. Your vehicle and driver are 100% private for your group only. We offer comfortable MPVs for up to 5 guests, VIP Innova Reborn for up to 6 guests, and Toyota Hiace minibuses for small groups up to 14 guests.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are entrance tickets included in the base charter rate?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The base charter rate covers your private AC vehicle, English-speaking driver, fuel, and parking fees. Attraction tickets, lunch, and optional activities like ATV or spa can be paid on-site or arranged upon request.',
              },
            },
          ],
        },
      ],
    },
    about: {
      title: 'About GoUbudTrip — Local Balinese Private Drivers & Tour Guides',
      description:
        'Meet GoUbudTrip—trusted local Balinese private drivers and bespoke Ubud tour planners offering authentic island hospitality.',
      canonicalUrl: `${SITE_URL}/tentang-kami`,
      ogImage: `${SITE_URL}/bali_jungle_bg_1783528784335.jpg`,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About Us', url: `${SITE_URL}/tentang-kami` },
        ]),
      ],
    },
    gallery: {
      title:
        lang === 'en'
          ? 'Bali & Ubud Tour Photo Gallery — GoUbudTrip'
          : 'Galeri Foto Wisata Bali & Ubud — GoUbudTrip',
      description:
        lang === 'en'
          ? 'Browse real travel photos from GoUbudTrip private tours across Ubud waterfalls, Mount Batur, rice terraces, and eastern Bali reefs.'
          : 'Lihat koleksi foto asli perjalanan privat GoUbudTrip di air terjun Ubud, Gunung Batur, terasering sawah, dan Bali Timur.',
      canonicalUrl: `${SITE_URL}/galeri`,
      ogImage: `${SITE_URL}/bali_volcano_bg_1783528702622.jpg`,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Gallery', url: `${SITE_URL}/galeri` },
        ]),
      ],
    },
    whyus: {
      title:
        lang === 'en'
          ? 'Why Choose GoUbudTrip — 100% Private Bali Ubud Tours & FAQs'
          : 'Keunggulan GoUbudTrip — Layanan Tour Ubud 100% Privat & FAQ',
      description:
        lang === 'en'
          ? 'Rated 5.0 stars: 100% private AC cars, local Ubud experts, transparent USD rates, and free cancellation 48 hours before departure.'
          : 'Dipercaya dengan rating 5.0: mobil AC 100% privat, driver lokal Ubud, tarif USD transparan, dan refund penuh 48 jam sebelumnya.',
      canonicalUrl: `${SITE_URL}/keunggulan`,
      ogImage: defaultSocialImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Why Choose Us', url: `${SITE_URL}/keunggulan` },
        ]),
        buildFaqSchema(),
      ],
    },
    contact: {
      title:
        lang === 'en'
          ? 'Contact GoUbudTrip — Book Private Ubud Driver & Tour Desk'
          : 'Hubungi GoUbudTrip — Konsultasi & Pemesanan Tour Ubud',
      description:
        lang === 'en'
          ? 'Contact GoUbudTrip in Ubud via WhatsApp, email, or Google Maps to book your private Bali tour, transfer, or custom day trip.'
          : 'Hubungi tim GoUbudTrip di Ubud via WhatsApp, email, atau Google Maps untuk konsultasi paket wisata privat dan sewa mobil Bali.',
      canonicalUrl: `${SITE_URL}/kontak`,
      ogImage: defaultSocialImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Contact', url: `${SITE_URL}/kontak` },
        ]),
      ],
    },
    thankyou: {
      title:
        lang === 'en'
          ? 'Booking Confirmation — GoUbudTrip'
          : 'Konfirmasi Pemesanan — GoUbudTrip',
      description:
        'Your private GoUbudTrip Bali Ubud tour booking summary and WhatsApp confirmation.',
      canonicalUrl: `${SITE_URL}/terima-kasih`,
      ogImage: defaultSocialImage,
      noindex: true,
    },
    blog: {
      title:
        lang === 'en'
          ? 'Bali Travel Journal & Ubud Guides | GoUbudTrip'
          : 'Jurnal Wisata Bali & Panduan Ubud | GoUbudTrip',
      description:
        lang === 'en'
          ? 'Read local Ubud travel guides, temple etiquette, Tegalalang Subak insights, and Bali waterfall tips written by the GoUbudTrip local team.'
          : 'Baca panduan wisata lokal Ubud, etika pura Bali, wawasan Subak Tegalalang, dan tips air terjun langsung dari tim lokal GoUbudTrip.',
      canonicalUrl: `${SITE_URL}/blog`,
      ogImage: defaultSocialImage,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'GoUbudTrip Bali Travel Journal',
          url: `${SITE_URL}/blog`,
          blogPost: BLOG_ARTICLES.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            url: `${SITE_URL}/blog/${a.slug}`,
            datePublished: a.datePublished,
          })),
        },
        buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Travel Journal', url: `${SITE_URL}/blog` },
        ]),
      ],
    },
    'not-found': {
      title:
        lang === 'en'
          ? 'Page Not Found (404) — GoUbudTrip'
          : 'Halaman Tidak Ditemukan (404) — GoUbudTrip',
      description:
        lang === 'en'
          ? 'The requested page could not be found. Return to GoUbudTrip or browse our private Bali and Ubud tour packages.'
          : 'Halaman yang Anda cari tidak ditemukan. Silakan kembali ke GoUbudTrip atau lihat pilihan paket tour privat Bali dan Ubud.',
      canonicalUrl: `${SITE_URL}/`,
      ogImage: defaultSocialImage,
      noindex: true,
    },
  };

  return seoMap[page === 'tour-detail' ? 'tours' : page === 'blog-detail' ? 'blog' : page];
}
