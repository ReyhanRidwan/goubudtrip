export interface ArticleContentSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  titleId: string;
  metaDescription: string;
  metaDescriptionId: string;
  category: string;
  categoryId: string;
  datePublished: string;
  dateModified: string;
  author: string;
  readTime: string;
  readTimeId: string;
  image: string;
  excerpt: string;
  excerptId: string;
  content: ArticleContentSection[];
  contentId: ArticleContentSection[];
  relatedTourSlug: string;
  relatedTourId: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'ancient-village-temples-ubud',
    slug: 'ancient-village-temples-ubud',
    title: 'Ubud 944 AD Village Temples & Balinese Traditions',
    titleId: 'Pura Desa Kuno Ubud 944 M & Tradisi Asli Bali',
    metaDescription:
      'Discover Ubud 944 AD ancient village temples, daily Canang Sari offerings, and authentic Balinese rural traditions with a private local host.',
    metaDescriptionId:
      'Jelajahi pura desa kuno Ubud tahun 944 M, tradisi canang sari harian, dan budaya autentik masyarakat Bali bersama host lokal privat.',
    category: 'Culture & Heritage',
    categoryId: 'Budaya & Sejarah',
    datePublished: '2026-12-10',
    dateModified: '2026-12-17',
    author: 'GoUbudTrip Local Team',
    readTime: '4 min read',
    readTimeId: '4 menit baca',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png',
    excerpt:
      'Step away from busy streets into century-old stone courtyards where daily offerings, Gamelan rehearsals, and rural hospitality remain part of everyday life.',
    excerptId:
      'Keluar sejenak dari keramaian menuju pura desa bersejarah tempat tradisi canang sari, budaya gotong royong, dan keramahan lokal tetap terjaga.',
    relatedTourSlug: 'half-day-bali-tour',
    relatedTourId: 'half-day-bali-temple-waterfall-terraces',
    content: [
      {
        heading: 'Stepping Back Over a Millennium in Rural Ubud',
        paragraphs: [
          'Beyond central Ubud’s cafés and boutique galleries, quiet village lanes preserve stone sanctuaries dating back more than a thousand years—including ancestral village temples documented as early as 944 AD. While iconic landmarks along main highways welcome thousands of daily buses, these peaceful rural courtyards remain deeply connected to local families who care for them generation after generation.',
          'Walking through weathered paras-stone split gates (Candi Bentar) alongside a Balinese host who grew up in the surrounding regency gives meaning to every detail. Instead of simply snapping a quick photo, you learn how ancient inscriptions, sacred banyan trees, and multi-tiered shrines reflect centuries of island history and community devotion.',
        ],
      },
      {
        heading: 'Tri Hita Karana and Daily Canang Sari Offerings',
        paragraphs: [
          'At the heart of Balinese temple life is the philosophy of Tri Hita Karana—maintaining harmony between people, nature, and the spiritual realm. Every morning before dawn and again at midday, villagers arrange fresh coconut-leaf baskets filled with frangipani, marigolds, rice, and incense known as Canang Sari.',
          'During quiet morning hours between 8:00 AM and 10:30 AM, visitors often hear soft Gamelan bronze notes drifting from community pavilions (Wantilan) or catch elders weaving ceremonial palm-leaf decorations for upcoming full-moon ceremonies (Purnama). These unhurried moments offer a window into living heritage rather than a staged performance.',
        ],
      },
      {
        heading: 'Temple Etiquette & Pairing Your Morning Visit',
        paragraphs: [
          'Entering any sacred courtyard in Bali requires simple, respectful dress: shoulders covered and a traditional sarong with a waist sash (selendang), which your private driver helps arrange at the entrance. Keep voices gentle, avoid stepping directly on fresh flower offerings along the stone pathways, and never step onto elevated shrine platforms reserved for priests.',
          'Because these historic village temples sit only minutes from lush highland valleys, they pair naturally with nearby waterfalls and terraced rice fields. A well-paced half-day morning itinerary lets you explore ancient stone architecture in cool morning air before unwinding beside Tegenungan Waterfall and the emerald ridges of Tegalalang.',
        ],
      },
    ],
    contentId: [
      {
        heading: 'Menelusuri Jejak Sejarah Lebih dari Seribu Tahun di Pedesaan Ubud',
        paragraphs: [
          'Di balik deretan kafe dan galeri seni di pusat Ubud, gang-gang pedesaan yang tenang masih menjaga pura-pura batu kuno berusia lebih dari seribu tahun—termasuk pura desa bersejarah yang tercatat sejak sekitar tahun 944 Masehi. Berbeda dengan destinasi besar di jalur utama yang dipadati bus wisata, kompleks pura desa ini masih terhubung erat dengan kehidupan keluarga lokal yang merawatnya secara turun-temurun.',
          'Melangkah melewati gerbang Candi Bentar berlumut bersama host lokal yang tumbuh besar di Bali membuka cerita di balik setiap ukiran batu. Anda tidak sekadar berfoto, tetapi memahami makna prasasti kuno, pohon beringin yang disakralkan, serta fungsi tiap pelinggih dalam tradisi spiritual masyarakat setempat.',
        ],
      },
      {
        heading: 'Filosofi Tri Hita Karana dan Tradisi Canang Sari Harian',
        paragraphs: [
          'Inti dari kehidupan pura di Bali berakar pada filosofi Tri Hita Karana, yaitu menjaga keseimbangan hubungan antara manusia dengan sesama, alam semesta, dan Sang Pencipta. Setiap pagi dan siang hari, warga menata wadah janur berisi bunga kamboja, gemitir, beras, serta dupa harum yang dikenal sebagai Canang Sari.',
          'Berkunjung pada pagi hari sekitar pukul 08.00 hingga 10.30 WITA memberikan suasana paling damai. Sering kali terdengar alunan gamelan dari bale banjar atau terlihat warga membuat hiasan janur menjelang upacara Purnama dan Tilem. Suasana ini menghadirkan pengalaman budaya yang tulus, bukan pertunjukan yang dibuat-buat.',
        ],
      },
      {
        heading: 'Etika Berkunjung ke Pura dan Kombinasi Rute Setengah Hari',
        paragraphs: [
          'Saat memasuki area suci pura di Bali, wisatawan wajib mengenakan pakaian yang sopan dengan bahu tertutup serta kain sarung dan selendang tradisional (biasanya tersedia di pintu masuk dan dibantu persiapannya oleh driver kami). Jaga suara tetap tenang, hindari menginjak persembahan canang di jalan setapak, dan jangan naik ke pelinggih tempat pemangku memimpin doa.',
          'Karena letak pura desa kuno ini berdekatan dengan lembah hijau Ubud, kunjungan budaya pagi hari sangat ideal dipadukan dengan Air Terjun Tegenungan serta Terasering Sawah Tegalalang dalam satu perjalanan setengah hari yang santai namun penuh makna.',
        ],
      },
    ],
  },
  {
    id: 'tegalalang-subak-guide',
    slug: 'tegalalang-rice-terraces-subak-guide',
    title: 'Subak Harmony at Tegalalang Rice Terraces, Ubud',
    titleId: 'Keajaiban Sistem Subak di Terasering Tegalalang Ubud',
    metaDescription:
      'Explore Bali UNESCO Subak irrigation at Tegalalang Rice Terraces in Ubud, including golden morning hours, trail tips, and quiet viewpoints.',
    metaDescriptionId:
      'Pelajari sistem irigasi tradisional Subak warisan UNESCO di Terasering Sawah Tegalalang Ubud, lengkap dengan jam terbaik dan tips foto pagi.',
    category: 'Nature & Countryside',
    categoryId: 'Alam & Pedesaan',
    datePublished: '2026-12-12',
    dateModified: '2026-12-17',
    author: 'GoUbudTrip Local Team',
    readTime: '4 min read',
    readTimeId: '4 menit baca',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795173152/tegenungan-waterfall.png',
    excerpt:
      'Discover how Bali’s UNESCO-recognized traditional irrigation system shapes the emerald ridges north of Ubud—plus local tips for golden morning light.',
    excerptId:
      'Mengenal sistem pengairan tradisional Subak warisan budaya dunia yang membentuk lanskap terasering hijau memukau di utara Ubud.',
    relatedTourSlug: 'ubud-palace-tirta-empul-jungle-swing',
    relatedTourId: 'ubud-iconic-tirta-empul-swing',
    content: [
      {
        heading: 'How Bali’s Traditional Subak System Works',
        paragraphs: [
          'Located roughly twenty minutes north of central Ubud, the steep emerald amphitheater of Tegalalang Rice Terraces is far more than a scenic backdrop. Its stepped curves are engineered through Subak—Bali’s thousand-year-old cooperative water management institution recognized by UNESCO as Cultural Heritage of Humanity.',
          'Rather than operating in isolation, farmers belonging to a Subak association coordinate planting calendars, water sharing from upstream mountain springs, and temple blessings at water shrines (Pura Ulun Carik). Gravity carries mineral-rich water downward from terrace to terrace, naturally nourishing rice crops while preventing hillside erosion during heavy tropical rains.',
        ],
      },
      {
        heading: 'Best Morning Hours for Golden Light and Cool Trails',
        paragraphs: [
          'Timing makes all the difference at Tegalalang. Arriving between 8:00 AM and 10:00 AM lets you walk across ridge footpaths before midday humidity rises and before large group vans crowd the narrow roadside viewpoints. Early morning sunlight slants through tall coconut palms, illuminating mist rising softly from the valley floor.',
          'Wear comfortable walking shoes or sandals with decent grip, as narrow earthen bunds between flooded paddies can become slippery after overnight rain. Carry small rupiah notes in case you cross into sections maintained by individual farming families who keep the mud steps repaired year-round.',
        ],
      },
      {
        heading: 'Quiet Viewpoints, Jungle Swings & Cultural Pairings',
        paragraphs: [
          'Most first-time visitors stop only at the crowded upper roadside terrace, missing quieter valley trails farther down the slope where farmers tend young green shoots by hand. Traveling with a local Balinese driver who knows side entrances gives you peaceful photo angles overlooking uninterrupted palm groves.',
          'If you enjoy scenic thrills, Tegalalang’s valley rim is also famous for panoramic jungle swings hovering high above the rice terraces. Combining Tegalalang with Ubud Royal Palace, Sacred Monkey Forest, and the sacred spring waters of Tirta Empul creates a balanced full-day journey through Ubud’s cultural and natural icons.',
        ],
      },
    ],
    contentId: [
      {
        heading: 'Mengenal Cara Kerja Sistem Irigasi Subak Warisan UNESCO',
        paragraphs: [
          'Berjarak sekitar dua puluh menit ke arah utara dari pusat Ubud, hamparan hijau bertingkat di Terasering Sawah Tegalalang bukan sekadar lanskap indah untuk berfoto. Lekuk pematang sawah yang curam ini dibentuk oleh Subak—sistem manajemen air kooperatif tradisional masyarakat Bali berusia lebih dari seribu tahun yang diakui UNESCO sebagai Warisan Budaya Dunia.',
          'Melalui organisasi Subak, para petani mengatur jadwal tanam serempak, pembagian aliran air dari mata air pegunungan, hingga ritual penghormatan alam di pura sawah (Pura Ulun Carik). Gravitasi mengalirkan air pegunungan secara merata dari petak tertinggi hingga ke dasar lembah, menjaga kesuburan tanah sekaligus mencegah erosi di lereng bukit.',
        ],
      },
      {
        heading: 'Waktu Terbaik Pagi Hari untuk Cahaya Keemasan dan Jalur Sejuk',
        paragraphs: [
          'Pemilihan waktu sangat menentukan kenyamanan saat berkunjung ke Tegalalang. Tiba antara pukul 08.00 hingga 10.00 pagi memberi kesempatan menyusuri jalur pematang sebelum terik matahari siang dan sebelum rombongan besar memadati area parkir utama. Sinar matahari pagi menembus pepohonan kelapa, memantulkan kilau lembut di atas kabut tipis lembah.',
          'Gunakan alas kaki yang nyaman dan tidak licin karena beberapa jalur tanah serta tangga di antara petak sawah bisa sedikit basah setelah hujan malam hari. Siapkan pula pecahan uang kecil untuk kotak donasi petani setempat yang merawat jalan setapak di area ladang mereka.',
        ],
      },
      {
        heading: 'Sudut Panorama Tenang, Jungle Swing, dan Rute Wisata Sehari',
        paragraphs: [
          'Banyak wisatawan hanya berhenti di tepi jalan utama, padahal berjalan sedikit ke sisi lembah yang lebih dalam menawarkan pemandangan sawah berlatar pohon kelapa tanpa keramaian. Bersama host lokal GoUbudTrip, Anda akan diarahkan ke titik pandang yang lebih sepi dan nyaman untuk bersantai maupun mengambil foto.',
          'Di tepi lembah Tegalalang juga tersedia wahana ayunan hutan (jungle swing) dengan latar pematang hijau yang ikonik. Memadukan kunjungan Tegalalang bersama Puri Saren Ubud, Sacred Monkey Forest, dan ritual penyucian Tirta Empul akan melengkapi liburan sehari Anda di Ubud secara menyeluruh.',
        ],
      },
    ],
  },
  {
    id: 'ubud-waterfalls-etiquette',
    slug: 'ubud-best-waterfalls-tegenungan-tibumana-kanto-lampo',
    title: 'Ubud Best Waterfalls: Tegenungan, Tibumana & Kanto Lampo',
    titleId: 'Air Terjun Terbaik Ubud: Tegenungan, Tibumana & Kanto Lampo',
    metaDescription:
      'Compare Tegenungan, Tibumana, and Kanto Lampo waterfalls near Ubud with step counts, photo timing, and private local driver travel tips.',
    metaDescriptionId:
      'Bandingkan akses, jumlah tangga, sudut foto terbaik, dan waktu nyaman ke Air Terjun Tegenungan, Tibumana, dan Kanto Lampo di dekat Ubud.',
    category: 'Waterfall Trail',
    categoryId: 'Wisata Air Terjun',
    datePublished: '2026-12-14',
    dateModified: '2026-12-17',
    author: 'GoUbudTrip Local Team',
    readTime: '5 min read',
    readTimeId: '5 menit baca',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164645/tirta-empul-temple-melukat-purification-bali.png',
    excerpt:
      'Compare accessibility, photo angles, and the ideal timing to enjoy Ubud’s iconic jungle cascades comfortably with a private local driver.',
    excerptId:
      'Simak perbandingan akses, sudut foto terbaik, dan waktu kunjungan paling nyaman untuk menikmati tiga air terjun unggulan di sekitar Ubud.',
    relatedTourSlug: 'ubud-waterfalls-monkey-forest-art-market',
    relatedTourId: 'ubud-waterfalls-monkey-market',
    content: [
      {
        heading: 'Three Distinct Jungle Cascades Around Gianyar & Ubud',
        paragraphs: [
          'Gianyar Regency—the green cultural heartland surrounding Ubud—is carved by volcanic river canyons where cool highland springs tumble over mossy basalt cliffs. While Bali boasts dozens of waterfalls across its northern mountains, three accessible cascades within 20 to 35 minutes of Ubud stand out for combining dramatic scenery with manageable day-trip travel times: Tegenungan, Tibumana, and Kanto Lampo.',
          'Each waterfall has its own personality, stair difficulty, and best lighting window. Knowing how they differ helps you pick the right sequence so you stay refreshed instead of exhausted.',
        ],
      },
      {
        heading: 'Comparing Access, Pools & Photo Angles',
        paragraphs: [
          'Tegenungan Waterfall is the grandest of the trio, pouring a wide curtain of mist into a broad canyon basin. Well-paved steps lead down to viewing decks and riverbanks, making it welcoming for families and travelers who prefer solid walkways and riverside cafés.',
          'Tibumana Waterfall lies farther east along a palm-lined village road and feels wonderfully tranquil in the early morning. A short 10-minute walk past bamboo bridges opens into a serene emerald plunge pool beneath a clean single-drop veil framed by lush cliff vines.',
          'Kanto Lampo Waterfall offers something completely different: multi-tiered black volcanic rock steps where cool water fans smoothly across wide ledges. Guests love stepping onto the lower wet rocks for iconic wide-angle photos—just remember the boulders can be slick, so moving carefully with local attendants is essential.',
        ],
      },
      {
        heading: 'What to Pack & Ideal Route Timing With a Private Driver',
        paragraphs: [
          'To visit two or three waterfalls comfortably in one day, start pickup around 8:00 AM. Visiting Tibumana and Kanto Lampo first beats midday queues at the photo rocks, leaving afternoon hours free for Sacred Monkey Forest, Ubud Art Market, or a leisurely lunch overlooking Tegalalang Rice Terraces.',
          'Pack quick-dry swimwear beneath light clothing, a compact microfiber towel, waterproof phone pouch, and strappy river sandals with sturdy tread rather than smooth flip-flops. Having your own private air-conditioned vehicle waiting at each trailhead means dry towels, spare clothes, and cold bottled water are always within easy reach between stops.',
        ],
      },
    ],
    contentId: [
      {
        heading: 'Tiga Karakter Air Terjun Tropis di Sekitar Ubud & Gianyar',
        paragraphs: [
          'Kabupaten Gianyar yang mengelilingi Ubud dibentuk oleh ngarai sungai vulkanik tempat mata air pegunungan mengalir deras melewati tebing batu basah berlumut. Meski Bali memiliki banyak air terjun di wilayah utara, tiga air terjun yang berjarak hanya 20 hingga 35 menit dari pusat Ubud menjadi favorit karena pemandangannya dramatis namun tetap mudah dijangkau dalam satu hari: Tegenungan, Tibumana, dan Kanto Lampo.',
          'Masing-masing memiliki karakter aliran air, kondisi anak tangga, dan waktu pencahayaan terbaik yang berbeda. Memahami perbedaannya membantu Anda menyusun urutan perjalanan yang jauh lebih nyaman.',
        ],
      },
      {
        heading: 'Perbandingan Akses Tangga, Kolam Alami & Sudut Foto',
        paragraphs: [
          'Air Terjun Tegenungan menawarkan debit air paling besar dan gagah di antara ketiganya. Tangga beton yang tertata rapi memudahkan akses bagi keluarga maupun wisatawan yang ingin menikmati panorama lembah serta kafe di tepi sungai tanpa jalur ekstrem.',
          'Air Terjun Tibumana berada lebih ke timur melewati jalan desa yang diapit kebun kelapa. Setelah berjalan kaki sekitar 10 menit melewati jembatan bambu kecil, Anda akan disambut kolam alami tenang dengan tirai air tunggal yang sangat asri di pagi hari.',
          'Air Terjun Kanto Lampo tampil unik lewat undakan tebing batu hitam lebar tempat air memancar menyebar di atas batuan alami. Pengunjung sering berfoto di bagian batu bawah yang ikonik—pastikan melangkah hati-hati mengikuti arahan petugas lokal karena permukaan batunya licin.',
        ],
      },
      {
        heading: 'Perlengkapan Wajib & Urutan Rute Terbaik Bersama Driver Privat',
        paragraphs: [
          'Agar bisa menikmati beberapa air terjun tanpa terasa terburu-buru, mulailah penjemputan sekitar pukul 08.00 pagi. Mengunjungi Tibumana dan Kanto Lampo terlebih dahulu membantu Anda menghindari antrean foto siang hari sebelum melanjutkan rute ke Terasering Tegalalang, Sacred Monkey Forest, atau Pasar Seni Ubud.',
          'Siapkan pakaian cepat kering, handuk kecil, kantong ponsel tahan air, serta sandal gunung atau alas kaki bertali yang tidak licin. Dengan mobil AC privat yang menunggu di area parkir tiap lokasi, Anda selalu bisa meninggalkan baju ganti dan barang berharga dengan aman di dalam kendaraan.',
        ],
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  const normalized = slug.trim().toLowerCase();
  return BLOG_ARTICLES.find((article) => article.slug === normalized);
}
