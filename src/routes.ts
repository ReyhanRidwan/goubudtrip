import { EXPERIENCES, FAQS } from './data';
import { Language } from './i18n';
import type { SEOHeadProps } from './components/SEOHead';

export const SITE_URL = 'https://goubudtrip.com';

export type AppPage =
  | 'home'
  | 'tours'
  | 'custom-tour'
  | 'tour-detail'
  | 'about'
  | 'gallery'
  | 'whyus'
  | 'contact'
  | 'thankyou';

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const PAGE_PATHS: Record<Exclude<AppPage, 'tour-detail'>, string> = {
  home: '/',
  tours: '/paket-tour',
  'custom-tour': '/custom-tour',
  about: '/tentang-kami',
  gallery: '/galeri',
  whyus: '/keunggulan',
  contact: '/kontak',
  thankyou: '/terima-kasih',
};

export function getExperienceSlug(experienceId: string): string {
  const exp = EXPERIENCES.find((e) => e.id === experienceId);
  return exp ? slugifyTitle(exp.title) : slugifyTitle(experienceId);
}

export function getPathForRoute(page: AppPage, experienceId?: string): string {
  if (page === 'tour-detail' && experienceId) {
    return `/${getExperienceSlug(experienceId)}`;
  }
  return PAGE_PATHS[page === 'tour-detail' ? 'tours' : page];
}

export function parsePathname(pathname: string): { page: AppPage; experienceId?: string } {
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

  return { page: 'home' };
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
    '@type': 'TouristTrip',
    name: exp.title,
    description: exp.shortDesc,
    url: canonicalUrl,
    image: exp.images && exp.images.length > 0 ? exp.images : [exp.cardImage],
    touristType: ['Couples', 'Families', 'Solo Travelers', 'Cultural Explorers'],
    provider: {
      '@type': 'TravelAgency',
      name: 'GoUbudTrip',
      url: SITE_URL,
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
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(exp.rating),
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
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getDocumentTitle(page: AppPage, lang: Language, experienceId?: string): string {
  return getPageSeoConfig(page, lang, experienceId).title;
}

export function getPageSeoConfig(
  page: AppPage,
  lang: Language,
  experienceId?: string
): SEOHeadProps {
  if (page === 'tour-detail' && experienceId) {
    const exp = EXPERIENCES.find((e) => e.id === experienceId);
    if (exp) {
      const slug = getExperienceSlug(exp.id);
      const canonicalUrl = `${SITE_URL}/${slug}`;
      const rawDesc = exp.shortDesc.trim();
      const description =
        rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;

      return {
        title: `${exp.title} — GoUbudTrip`,
        description,
        canonicalUrl,
        ogImage: exp.cardImage || exp.bgImage,
        ogType: 'product',
        schemas: [
          buildTouristTripSchema(exp, canonicalUrl),
          buildBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Tour Packages', url: `${SITE_URL}/paket-tour` },
            { name: exp.title, url: canonicalUrl },
          ]),
        ],
      };
    }
  }

  const seoMap: Record<Exclude<AppPage, 'tour-detail'>, SEOHeadProps> = {
    home: {
      title: 'GoUbudTrip — Private Bali Ubud Tours, Activities & Custom Travel',
      description:
        'Discover curated private Bali Ubud tours, sacred temple visits, hidden waterfalls, ATV & rafting adventures with local Balinese guides at GoUbudTrip.',
      canonicalUrl: SITE_URL,
      ogImage:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/308b013b-5ab7-4c26-af73-b6f076232206.png',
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
        'Explore affordable private Ubud day tour packages including Kintamani Volcano, Tegalalang Rice Terrace, Tirta Empul, and custom Bali itineraries.',
      canonicalUrl: `${SITE_URL}/paket-tour`,
      ogImage:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/308b013b-5ab7-4c26-af73-b6f076232206.png',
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
          { name: 'Home', url: SITE_URL },
          { name: 'Tour Packages', url: `${SITE_URL}/paket-tour` },
        ]),
      ],
    },
    'custom-tour': {
      title:
        lang === 'en'
          ? 'Customize Your Private Ubud Tour — GoUbudTrip'
          : 'Custom Paket Tour Ubud Privat — GoUbudTrip',
      description:
        lang === 'en'
          ? 'Design your own private Bali Ubud itinerary with custom temples, waterfalls, swings, ATV, and private air-conditioned car.'
          : 'Rancang sendiri rute wisata Ubud privat Anda: pilih pura, air terjun, jungle swing, ATV, serta mobil AC dan driver lokal.',
      canonicalUrl: `${SITE_URL}/custom-tour`,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Customize Tour', url: `${SITE_URL}/custom-tour` },
        ]),
      ],
    },
    about: {
      title: 'About GoUbudTrip — Local Balinese Private Drivers & Tour Guides',
      description:
        'Meet the local team behind GoUbudTrip. Trusted private Bali drivers and bespoke tour planners based in Ubud, Bali.',
      canonicalUrl: `${SITE_URL}/tentang-kami`,
      ogImage: `${SITE_URL}/bali_jungle_bg_1783528784335.jpg`,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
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
          ? 'Browse real travel photos from GoUbudTrip private tours across Ubud waterfalls, Mount Batur volcano, rice terraces, and eastern Bali reefs.'
          : 'Lihat koleksi foto asli perjalanan privat GoUbudTrip di air terjun Ubud, Gunung Batur, terasering sawah, dan perairan Bali Timur.',
      canonicalUrl: `${SITE_URL}/galeri`,
      ogImage: `${SITE_URL}/bali_volcano_bg_1783528702622.jpg`,
    },
    whyus: {
      title:
        lang === 'en'
          ? 'Why Choose GoUbudTrip — 100% Private Bali Ubud Tours & FAQs'
          : 'Keunggulan GoUbudTrip — Layanan Tour Ubud 100% Privat & FAQ',
      description:
        lang === 'en'
          ? 'Learn why international travelers rate GoUbudTrip 5.0 stars: 100% private AC cars, local Ubud experts, transparent USD rates, and 48h free cancellation.'
          : 'Alasan wisatawan memilih GoUbudTrip dengan rating 5.0: mobil AC 100% privat, driver lokal Ubud berpengalaman, tarif transparan, dan refund 48 jam.',
      canonicalUrl: `${SITE_URL}/keunggulan`,
      schemas: [buildFaqSchema()],
    },
    contact: {
      title:
        lang === 'en'
          ? 'Contact GoUbudTrip — Book Private Ubud Driver & Tour Desk'
          : 'Hubungi GoUbudTrip — Konsultasi & Pemesanan Tour Ubud',
      description:
        lang === 'en'
          ? 'Contact GoUbudTrip in Ubud, Bali via WhatsApp, email, or Google Maps to arrange your private Bali tour, airport transfer, or custom day trip.'
          : 'Hubungi tim GoUbudTrip di Ubud, Bali melalui WhatsApp, email, atau Google Maps untuk konsultasi paket wisata privat dan sewa mobil.',
      canonicalUrl: `${SITE_URL}/kontak`,
    },
    thankyou: {
      title:
        lang === 'en'
          ? 'Booking Confirmation — GoUbudTrip'
          : 'Konfirmasi Pemesanan — GoUbudTrip',
      description:
        'Your private GoUbudTrip Bali Ubud tour booking summary and WhatsApp confirmation.',
      canonicalUrl: `${SITE_URL}/terima-kasih`,
      noindex: true,
    },
  };

  return seoMap[page === 'tour-detail' ? 'tours' : page];
}
