const CLOUDINARY_HOST = 'res.cloudinary.com';
const UPLOAD_MARKER = '/image/upload/';

export function optimizeCloudinaryUrl(
  url: string,
  width?: number,
  quality: 'auto:good' | 'auto:eco' | 'auto' = 'auto:good',
  includeCropLimit = true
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
    transforms.push(`w_${width}`);
    if (includeCropLimit) {
      transforms.push('c_limit');
    }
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
  'polaris-jungle-buggy-fleet-ubud-basecamp-bali.png': {
    en: 'Fleet of Polaris 4x4 off-road jungle buggies lined up at Ubud adventure basecamp, Bali',
    id: 'Deretan armada mobil buggy off-road Polaris 4x4 siap berpetualang di basecamp Ubud, Bali',
  },
  'ubud-traditional-morning-market-cooking-class-bali.png': {
    en: 'Fresh local spices and tropical produce at Ubud traditional morning market before Balinese cooking class',
    id: 'Bumbu segar dan hasil bumi lokal di pasar pagi tradisional Ubud sebelum kelas memasak Bali',
  },
  'ubud-balinese-cooking-class-traditional-compound-bali.png': {
    en: 'Hands-on Balinese culinary class inside an authentic family home compound in Ubud, Bali',
    id: 'Kelas memasak kuliner Bali langsung di dapur rumah adat tradisional keluarga di Ubud, Bali',
  },
  'tibumana-waterfall-ubud-bali-private-tour.png': {
    en: 'Private guided morning visit to secluded Tibumana Waterfall surrounded by palms near Ubud, Bali',
    id: 'Kunjungan tur privat ke Air Terjun Tibumana yang asri dikelilingi pepohonan tropis dekat Ubud, Bali',
  },
  'kanto-lampo-waterfall-ubud-gianyar-bali.png': {
    en: 'Stepped cliffside cascades of Kanto Lampo Waterfall in Gianyar near Ubud, Bali',
    id: 'Air Terjun Kanto Lampo dengan undakan tebing batu alaminya di Gianyar dekat Ubud, Bali',
  },
  'mount-batur-sunrise-hiking-summit-silhouette-bali.png': {
    en: 'Silhouette of hikers watching golden sunrise from Mount Batur crater summit in Kintamani, Bali',
    id: 'Siluet pendaki menikmati matahari terbit keemasan dari puncak kawah Gunung Batur Kintamani, Bali',
  },
  'bali-pulina-luwak-coffee-tasting-ubud-bali.png': {
    en: 'Traditional Balinese Luwak coffee and herbal tea tasting tray overlooking lush jungle at Bali Pulina, Ubud',
    id: 'Sajian mencicipi kopi Luwak dan teh herbal Bali dengan pemandangan hutan hijau di Bali Pulina, Ubud',
  },
  'tegallalang-rice-terrace-ubud-gianyar-bali.png': {
    en: 'Lush stepped rice terraces framed by coconut palms at Tegallalang in Gianyar, Ubud, Bali',
    id: 'Terasering sawah hijau bertingkat dengan pepohonan kelapa di Tegallalang Gianyar, Ubud, Bali',
  },
  'nungnung-waterfall-petang-badung-bali.png': {
    en: 'Powerful 70-meter Nungnung Waterfall plunging into misty rainforest canyon in Petang, Badung, Bali',
    id: 'Air Terjun Nungnung setinggi 70 meter di tengah lembah hutan hujan berkabut, Petang, Badung, Bali',
  },
  'pura-taman-ayun-royal-temple-mengwi-bali.png': {
    en: 'Multi-tiered Balinese Meru shrines of Pura Taman Ayun Royal Temple surrounded by lotus moat in Mengwi, Bali',
    id: 'Deretan meru bertingkat Pura Kerajaan Taman Ayun yang dikelilingi kolam teratai di Mengwi, Bali',
  },
  'sayan-valley-sunset-restaurant-dining-ubud-bali.png': {
    en: 'Scenic open-air restaurant dining overlooking lush Sayan Valley rainforest at sunset in Ubud, Bali',
    id: 'Suasana bersantap di restoran terbuka dengan pemandangan lembah hijau Lembah Sayan saat senja di Ubud, Bali',
  },
  'traditional-luwak-coffee-roasting-ubud-bali.png': {
    en: 'Traditional Balinese clay-pot roasting of Luwak coffee beans over wood fire in Ubud, Bali',
    id: 'Proses sangrai tradisional biji kopi Luwak Bali menggunakan kuali tanah liat di atas tungku kayu di Ubud',
  },
  'kroya-waterfall-natural-waterslide-aling-aling-bali.png': {
    en: 'Thrilling natural rock waterslide cascading down Kroya Waterfall near Aling-Aling in Sambangan, Bali',
    id: 'Seluncuran batu alami di Air Terjun Kroya kawasan wisata Air Terjun Aling-Aling Sambangan, Bali',
  },
  'puri-saren-agung-ubud-royal-palace-gate-bali.png': {
    en: 'Ornate carved stone entrance gate of historic Puri Saren Agung Ubud Royal Palace in Bali',
    id: 'Gerbang batu berukir megah khas kerajaan Bali di Istana Kerajaan Puri Saren Agung Ubud',
  },
  'tirta-empul-holy-water-temple-melukat-purification-bali.png': {
    en: 'Sacred spring water spouts during Melukat purification ceremony at Tirta Empul Holy Water Temple, Bali',
    id: 'Pancuran mata air suci saat upacara penyucian Melukat di Pura Tirta Empul, Tampaksiring, Bali',
  },
  'tanjung-benoa-flying-fish-water-sport-bali.png': {
    en: 'Exciting Flying Fish inflatable water sport soaring above turquoise waves at Tanjung Benoa beach, Bali',
    id: 'Aktivitas watersport Flying Fish melayang di atas ombak laut jernih Pantai Tanjung Benoa, Bali',
  },
  'ubud-atv-cave-tunnel-adventure-bali.png': {
    en: 'Off-road ATV quad bike riding through a dramatic carved stone cave tunnel in Ubud jungle, Bali',
    id: 'Petualangan ATV quad bike melintasi terowongan gua batu alam di jalur hutan Ubud, Bali',
  },
  'authentic-balinese-indonesian-feast-lunch-ubud.png': {
    en: 'Authentic Balinese and Indonesian buffet lunch spread with satay, tropical greens, and sambal in Ubud',
    id: 'Sajian makan siang prasmanan khas Bali dan Indonesia autentik lengkap dengan sate lilit di Ubud',
  },
  'kanto-lampo-waterfall-swimming-pool-ubud-bali.png': {
    en: 'Travelers enjoying the natural plunge pool beneath Kanto Lampo tiered rock waterfall near Ubud, Bali',
    id: 'Wisatawan berenang di kolam alami di bawah air terjun tebing berundak Kanto Lampo dekat Ubud, Bali',
  },
  'sacred-monkey-forest-ubud-walkway-macaque-bali.png': {
    en: 'Balinese long-tailed macaque seated along a shaded stone forest walkway in Sacred Monkey Forest Ubud',
    id: 'Monyet ekor panjang Bali di jalur jalan setapak batu teduh kawasan Sacred Monkey Forest Ubud',
  },
  'ubud-atv-river-crossing-bamboo-forest-bali.png': {
    en: 'Off-road ATV quad bike riding through a river crossing inside a shaded bamboo forest in Ubud, Bali',
    id: 'Petualangan ATV quad bike melintasi aliran sungai di tengah hutan bambu teduh di Ubud, Bali',
  },
  'ubud-atv-waterfall-jungle-mud-track-bali.png': {
    en: 'ATV quad bike riders cruising past a jungle waterfall and mud splash trail in Ubud, Bali',
    id: 'Pengendara ATV quad bike melintasi jalur lumpur hutan dekat air terjun di Ubud, Bali',
  },
  'tegallalang-rice-terrace-bird-nest-photo-spot-ubud-bali.png': {
    en: 'Woven hanging bird nest photo spot overlooking emerald Tegallalang rice terraces in Ubud, Bali',
    id: 'Spot foto sarang burung gantung ikonik dengan pemandangan terasering sawah Tegallalang di Ubud, Bali',
  },
  'bali-swing-red-dress-tegallalang-rice-terrace-ubud.png': {
    en: 'Woman in a flowing red dress soaring on a Bali jungle swing over Tegallalang rice terraces in Ubud',
    id: 'Wisatawan bergaun merah mengayun di atas lembah hijau terasering sawah Tegallalang Ubud, Bali',
  },
  'seminyak-fine-dining-indonesian-cuisine-restaurant-bali.png': {
    en: 'Contemporary fine dining Indonesian cuisine restaurant ambiance in Seminyak, Bali',
    id: 'Suasana restoran fine dining hidangan Indonesia modern di kawasan Seminyak, Bali',
  },
  'ubud-jungle-buggy-mud-splash-track-bali.png': {
    en: 'Off-road jungle buggy splashing through a muddy forest track in Ubud highlands, Bali',
    id: 'Mobil buggy off-road melibas genangan lumpur di sirkuit hutan Ubud, Bali',
  },
  'ubud-atv-quad-bike-waterfall-splash-and-spa-bali.png': {
    en: 'ATV quad bike riding past a scenic waterfall splash track in Ubud jungle, Bali',
    id: 'Wisata ATV quad bike melintasi jalur air terjun di tengah hutan Ubud, Bali',
  },
  'diamond-beach-nusa-penida-cliff-stairs-bali.png': {
    en: 'Carved limestone cliff stairs descending toward turquoise waves at Diamond Beach, Nusa Penida, Bali',
    id: 'Tangga tebing kapur ikonik menuju pantai pasir putih dan laut biru di Diamond Beach, Nusa Penida, Bali',
  },
  'kelingking-beach-trex-cliff-nusa-penida-bali.png': {
    en: 'Dramatic T-Rex-shaped coastal cliff and white-sand bay at Kelingking Beach, Nusa Penida, Bali',
    id: 'Tebing karang menyerupai T-Rex yang megah di Pantai Kelingking, Nusa Penida, Bali',
  },
  'broken-beach-pasih-uug-nusa-penida-bali.png': {
    en: 'Natural stone arch sea bridge enclosing turquoise waters at Broken Beach (Pasih Uug), Nusa Penida, Bali',
    id: 'Lengkungan tebing batu alami di teluk laut biru Broken Beach (Pasih Uug), Nusa Penida, Bali',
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

