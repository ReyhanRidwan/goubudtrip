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
  'mount-batur-sunrise-trekking-bali.png': {
    en: 'Golden sunrise view above the clouds from Mount Batur volcanic summit in Kintamani, Bali',
    id: 'Pemandangan matahari terbit di atas lautan awan dari puncak Gunung Batur Kintamani, Bali',
  },
  'ayung-river-white-water-rafting-ubud-bali.png': {
    en: 'Guided white water rafting expedition through tropical river gorges along Ayung River in Ubud',
    id: 'Ekspedisi arung jeram bersama pemandu melewati lembah sungai tropis Sungai Ayung Ubud',
  },
  'ubud-atv-quad-bike-jungle-adventure-bali.png': {
    en: 'Off-road ATV quad bike adventure riding along tropical jungle trails in Ubud, Bali',
    id: 'Petualangan ATV quad bike off-road melintasi jalur hutan tropis di Ubud, Bali',
  },
  'garuda-wisnu-kencana-gwk-cultural-park-bali.png': {
    en: 'Monumental Garuda Wisnu Kencana statue at GWK Cultural Park in southern Bali',
    id: 'Patung ikonik Garuda Wisnu Kencana di Taman Budaya GWK Bali Selatan',
  },
  'pura-kehen-temple-bangli-bali.png': {
    en: 'Historic terraced stone courtyard and Balinese shrines of Pura Kehen Temple in Bangli, Bali',
    id: 'Pura kuno Pura Kehen dengan arsitektur batu berundak tradisional di Bangli, Bali',
  },
  'jatiluwih-rice-terraces-unesco-tabanan-bali.png': {
    en: 'UNESCO-listed Jatiluwih green rice terraces stretching across Tabanan highlands in Bali',
    id: 'Terasering sawah hijau warisan UNESCO di Jatiluwih, Tabanan, Bali',
  },
  'jatiluwih-rice-terraces-aerial-drone-view-bali.png': {
    en: 'Aerial drone panorama of Jatiluwih terraced rice fields and palm groves in Tabanan, Bali',
    id: 'Panorama udara drone hamparan sawah bertingkat Jatiluwih di Tabanan, Bali',
  },
  'ubud-monkey-forest-sacred-sanctuary-bali.png': {
    en: 'Lush mossy stone bridge and tropical forest inside Ubud Sacred Monkey Forest Sanctuary, Bali',
    id: 'Jembatan batu berlumut dan hutan tropis di kawasan suaka Sacred Monkey Forest Ubud, Bali',
  },
  'pura-taman-saraswati-ubud-water-palace-bali.png': {
    en: 'Pura Taman Saraswati Ubud Water Palace with blooming lotus ponds and carved Balinese gates',
    id: 'Pura Taman Saraswati Ubud Water Palace dengan kolam teratai dan gerbang ukiran khas Bali',
  },
  'traditional-balinese-massage-spa-ubud-bali.png': {
    en: 'Relaxing traditional Balinese spa massage and floral bath treatment in Ubud, Bali',
    id: 'Perawatan pijat spa tradisional Bali yang menenangkan dengan bunga tropis di Ubud, Bali',
  },
  'bali-handara-gate-bedugul-north-bali.png': {
    en: 'Iconic traditional Balinese split gate at Handara Golf & Resort surrounded by misty Bedugul mountains',
    id: 'Gerbang ikonik khas Bali di Handara Gate Bedugul yang dikelilingi pegunungan sejuk Bali Utara',
  },
  'aling-aling-waterfall-cliff-jumping-sambangan-bali.png': {
    en: 'Aling-Aling Waterfall cascade and natural cliff-jumping canyon in Sambangan, North Bali',
    id: 'Air Terjun Aling-Aling dengan tebing lompat dan seluncuran alami di Desa Sambangan, Bali Utara',
  },
  'tanjung-benoa-bali-water-sports-parasailing.png': {
    en: 'Parasailing, jet ski, and banana boat water sports over clear turquoise waters at Tanjung Benoa, Bali',
    id: 'Aktivitas watersport parasailing, jet ski, dan banana boat di pantai Tanjung Benoa, Bali',
  },
  'uluwatu-temple-kecak-fire-dance-sunset-bali.png': {
    en: 'Traditional Balinese Kecak fire dance performance at sunset overlooking Uluwatu cliffside ocean',
    id: 'Pertunjukan tari Kecak dan api tradisional Bali saat matahari terbenam di tebing Uluwatu',
  },
  'pura-luhur-uluwatu-cliff-temple-bali.png': {
    en: 'Ancient sea temple of Pura Luhur Uluwatu perched atop dramatic ocean cliffs in southern Bali',
    id: 'Pura Luhur Uluwatu yang berdiri megah di puncak tebing karang menghadap Samudra Hindia, Bali',
  },
  'ubud-atv-river-track-adventure-bali.png': {
    en: 'ATV quad bike riding through shallow tropical jungle river tracks in Ubud, Bali',
    id: 'Petualangan naik ATV quad bike melintasi aliran sungai dangkal di hutan Ubud, Bali',
  },
  'ubud-atv-mud-track-rice-field-adventure-bali.png': {
    en: 'Off-road ATV quad biking along muddy jungle trails and lush rice fields in Ubud, Bali',
    id: 'Wisata ATV off-road melewati jalur lumpur dan persawahan hijau di Ubud, Bali',
  },
  'ubud-jungle-bed-swing-aloha-ubud-bali.png': {
    en: 'Romantic hanging jungle bed swing overlooking emerald rainforest valley at Aloha Ubud, Bali',
    id: 'Ayunan ranjang gantung ikonik dengan pemandangan hutan tropis di Aloha Ubud, Bali',
  },
  'aloha-ubud-swing-balinese-gate-photo-spot-bali.png': {
    en: 'Traditional carved Balinese gate photo spot framed by tropical jungle at Aloha Ubud Swing, Bali',
    id: 'Spot foto gerbang ukiran tradisional Bali berlatar hutan hijau di Aloha Ubud Swing, Bali',
  },
  'ubud-polaris-jungle-buggy-off-road-adventure-bali.png': {
    en: 'Polaris 4x4 jungle buggy racing along muddy off-road forest tracks in Ubud, Bali',
    id: 'Petualangan mobil buggy off-road Polaris 4x4 melintasi sirkuit hutan berlumpur di Ubud, Bali',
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

