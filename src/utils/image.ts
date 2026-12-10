const CLOUDINARY_HOST = 'res.cloudinary.com';
const UPLOAD_MARKER = '/image/upload/';

export function optimizeCloudinaryUrl(
  url: string,
  width?: number,
  quality: 'auto:good' | 'auto:eco' | 'auto' = 'auto:good'
): string {
  if (!url || !url.includes(CLOUDINARY_HOST) || !url.includes(UPLOAD_MARKER)) {
    return url;
  }

  const [prefix, rest] = url.split(UPLOAD_MARKER);
  if (!rest) return url;

  // Avoid double-transforming if URL already has transformation directives before v123/
  const firstSegment = rest.split('/')[0];
  if (firstSegment && !/^v\d+$/.test(firstSegment) && firstSegment.includes('f_auto')) {
    return url;
  }

  const transforms = ['f_auto', `q_${quality}`];
  if (width && width > 0) {
    transforms.push(`w_${width}`, 'c_limit');
  }

  return `${prefix}${UPLOAD_MARKER}${transforms.join(',')}/${rest}`;
}

export function getCloudinarySrcSet(
  url: string,
  widths: number[] = [480, 800, 1280],
  quality: 'auto:good' | 'auto:eco' | 'auto' = 'auto:good'
): string | undefined {
  if (!url || !url.includes(CLOUDINARY_HOST) || !url.includes(UPLOAD_MARKER)) {
    return undefined;
  }

  return widths
    .map((w) => `${optimizeCloudinaryUrl(url, w, quality)} ${w}w`)
    .join(', ');
}

const UUID_FILENAME_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.[a-z0-9]+$/i;

const DESCRIPTIVE_IMAGE_ALTS: Record<string, { en: string; id: string }> = {
  'traditional-jukung-boat-snorkeling-bali.png': {
    en: 'Traditional Balinese jukung outrigger boat for Blue Lagoon snorkeling tour in eastern Bali',
    id: 'Perahu jukung tradisional Bali untuk wisata snorkeling Blue Lagoon di Bali Timur',
  },
  'tanjung-jepun-snorkeling-clear-water-bali.png': {
    en: 'Crystal-clear turquoise water and coral reef at Tanjung Jepun snorkeling spot in Bali',
    id: 'Air laut jernih dan terumbu karang di spot snorkeling Tanjung Jepun Bali',
  },
  'snorkeling-eastern-bali.png': {
    en: 'Snorkeling among colorful coral reefs and tropical fish in eastern Bali',
    id: 'Aktivitas snorkeling menikmati terumbu karang dan ikan tropis di Bali Timur',
  },
  'ubud-cooking-class.png': {
    en: 'Authentic Balinese traditional cooking class experience in a local Ubud village',
    id: 'Kelas memasak hidangan tradisional Bali autentik di desa lokal Ubud',
  },
  'tegenungan-waterfall.png': {
    en: 'Scenic Tegenungan Waterfall surrounded by lush tropical jungle near Ubud, Bali',
    id: 'Pemandangan Air Terjun Tegenungan yang dikelilingi hutan tropis hijau dekat Ubud, Bali',
  },
  'ubud-jungle-swing.png': {
    en: 'Ubud jungle swing overlooking lush tropical rainforest and emerald rice terraces in Bali',
    id: 'Ayunan hutan Ubud dengan pemandangan lembah hijau dan terasering sawah Bali',
  },
  'tirta-empul-temple-melukat-purification-bali.png': {
    en: 'Traditional Balinese Melukat water purification ritual at sacred Tirta Empul Temple near Ubud',
    id: 'Ritual penyucian diri Melukat di kolam suci Pura Tirta Empul dekat Ubud, Bali',
  },
  'ayung-river-rafting-ubud-bali.png': {
    en: 'White water rafting adventure through tropical jungle rapids on Ayung River in Ubud, Bali',
    id: 'Petualangan arung jeram melewati aliran sungai hutan tropis di Sungai Ayung Ubud, Bali',
  },
  'tegalalang-rice-terraces-ubud-bali.png': {
    en: 'Emerald green Tegalalang Rice Terraces with palm trees in Ubud, Bali',
    id: 'Hamparan hijau Terasering Sawah Tegalalang dengan pepohonan kelapa di Ubud, Bali',
  },
  'tegalalang-rice-terraces-aerial-view-ubud.png': {
    en: 'Aerial panoramic view of iconic Tegalalang Rice Terraces and Subak irrigation valleys in Ubud',
    id: 'Panorama udara Terasering Sawah Tegalalang dan lembah sistem Subak di Ubud, Bali',
  },
  'celuk-village-silver-crafting-ubud-bali.png': {
    en: 'Traditional Balinese silver jewelry artisan crafting at Celuk Village near Ubud, Bali',
    id: 'Pengrajin perhiasan perak tradisional Bali di Desa Celuk dekat Ubud, Bali',
  },
  'goa-gajah-elephant-cave-entrance-ubud-bali.png': {
    en: 'Ancient carved stone entrance of Goa Gajah Elephant Cave Temple in Ubud, Bali',
    id: 'Pintu gua berukir kuno di situs bersejarah Pura Goa Gajah Ubud, Bali',
  },
  'tibumana-waterfall-ubud-bali.png': {
    en: 'Serene Tibumana Waterfall plunging into a turquoise jungle pool near Ubud, Bali',
    id: 'Air Terjun Tibumana yang tenang dengan kolam alami di tengah hutan dekat Ubud, Bali',
  },
  'sacred-monkey-forest-sanctuary-ubud-bali.png': {
    en: 'Balinese long-tailed macaques in the Sacred Monkey Forest Sanctuary of Ubud, Bali',
    id: 'Monyet ekor panjang Bali di kawasan suaka alam Sacred Monkey Forest Ubud',
  },
  'ubud-art-market-handicrafts-rattan-bags-bali.png': {
    en: 'Colorful Balinese woven rattan bags and local handicrafts at Ubud Art Market',
    id: 'Tas rotan anyaman dan kerajinan tangan lokal warna-warni di Pasar Seni Ubud, Bali',
  },
  'tegalalang-rice-terrace-green-valley-ubud-bali.png': {
    en: 'Lush green tropical valley and stepped rice paddies at Tegalalang Rice Terrace in Ubud, Bali',
    id: 'Lembah tropis hijau dan pematang sawah bertingkat di Tegalalang Rice Terrace Ubud, Bali',
  },
};

export function getImageAltText(
  url: string | undefined,
  fallback: string,
  lang: 'en' | 'id' = 'en'
): string {
  if (!url || !url.includes(CLOUDINARY_HOST)) {
    return fallback;
  }

  const cleanUrl = url.split('?')[0];
  const filename = cleanUrl.slice(cleanUrl.lastIndexOf('/') + 1).toLowerCase();
  if (!filename || UUID_FILENAME_REGEX.test(filename)) {
    return fallback;
  }

  const mapped = DESCRIPTIVE_IMAGE_ALTS[filename];
  if (mapped) {
    return mapped[lang];
  }

  const readable = filename
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();

  return readable || fallback;
}

