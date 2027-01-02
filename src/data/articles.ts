export type ArticleContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: Array<{ label?: string; text: string }> }
  | { type: 'image'; src: string; alt: string; caption?: string; maxWidth?: number };

export interface ArticleContentSection {
  heading?: string;
  paragraphs: string[];
  blocks?: ArticleContentBlock[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  titleId: string;
  seoTitle?: string;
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
  imageAlt?: string;
  imagePosition?: 'center' | 'lower' | 'upper';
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
  {
    id: 'ubud-travel-tips-for-first-timers',
    slug: 'ubud-travel-tips-for-first-timers',
    title: 'Ubud Travel Tips for First Timers, From Local Drivers',
    titleId: 'Ubud Travel Tips for First Timers, From Local Drivers',
    seoTitle: 'Ubud Travel Tips for First Timers: Timing, Rain & Temples',
    metaDescription:
      'Ubud travel tips for first timers from local drivers: when to reach Tegallalang and Tirta Empul, rainy season advice, and temple dress rules.',
    metaDescriptionId:
      'Ubud travel tips for first timers from local drivers: when to reach Tegallalang and Tirta Empul, rainy season advice, and temple dress rules.',
    category: 'Local Travel Tips',
    categoryId: 'Local Travel Tips',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    author: 'GoUbudTrip Local Team',
    readTime: '4 min read',
    readTimeId: '4 min read',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795274286/tirta-empul-holy-water-temple-melukat-purification-bali.png',
    excerpt:
      'The short version: reach Tegallalang Rice Terrace and Tirta Empul around 8 or 9 a.m., and no later than 9:30. In the rainy season, consider skipping Kintamani, and for temple visits, plan on wearing a sarong.',
    excerptId:
      'The short version: reach Tegallalang Rice Terrace and Tirta Empul around 8 or 9 a.m., and no later than 9:30. In the rainy season, consider skipping Kintamani, and for temple visits, plan on wearing a sarong.',
    relatedTourSlug: 'ubud-palace-tirta-empul-jungle-swing',
    relatedTourId: 'ubud-iconic-tirta-empul-swing',
    content: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'The short version: reach Tegallalang Rice Terrace and Tirta Empul around 8 or 9 a.m., and no later than 9:30. In the rainy season, consider skipping Kintamani, and for temple visits, plan on wearing a sarong.',
          },
          {
            type: 'p',
            text: 'From our daily experience guiding travelers around Ubud, these small details can change how your whole day feels. Here is what we tell our own guests.',
          },
        ],
      },
      {
        heading: 'Best Time to Visit Tegallalang Rice Terrace and Tirta Empul',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'For both of these popular spots, morning is the most comfortable time to arrive. Aim for 8 or 9 a.m., or 9:30 at the latest.',
          },
          {
            type: 'ul',
            items: [
              { label: 'Fewer people:', text: "It's not too crowded yet." },
              {
                label: 'A more natural feel:',
                text: 'With a quieter atmosphere, the scenery feels more like itself.',
              },
              {
                label: 'An easier cleansing ritual:',
                text: "If you'd like to take part at Tirta Empul, this window is more comfortable for it.",
              },
            ],
          },
          { type: 'h3', text: 'Planning your morning' },
          {
            type: 'p',
            text: 'If these two places are on your list, build the start of your day around them. A [private Ubud custom day trip](/custom-tour) lets you set your pickup so you can arrive in that morning window.',
          },
        ],
      },
      {
        heading: 'Visiting Ubud in Rainy Season',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "If it's the rainy season, we usually suggest avoiding the Kintamani area. Kintamani is known for its volcano and lake views, but rain often brings heavy fog up there.",
          },
          {
            type: 'ul',
            items: [
              {
                label: 'The view may disappear:',
                text: 'Fog can hide both the volcano and the lake.',
              },
              {
                label: 'Your time matters:',
                text: 'You could make the trip up and not see the scenery you came for.',
              },
            ],
          },
          {
            type: 'p',
            text: 'If Kintamani is high on your wish list, talk to your driver about the weather before you set off.',
          },
        ],
      },
      {
        heading: 'Tirta Empul Dress Code and Temple Etiquette',
        paragraphs: [],
        blocks: [
          {
            type: 'image',
            src: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1797848171/balinese-temple-sarong-dress-code-ubud-driver.png',
            alt: 'Local Ubud driver with guests wearing traditional Balinese sarongs at a sacred temple gate',
            caption: 'Wearing traditional Balinese sarongs before entering a sacred temple in Ubud.',
          },
          {
            type: 'p',
            text: "Temples around Ubud are sacred places, so there are a few customs to respect before you go in. The good news is that they're simple.",
          },
          { type: 'h3', text: 'What to wear' },
          {
            type: 'ul',
            items: [
              {
                label: 'Wear a sarong:',
                text: 'Balinese temple attire is required, and the sarong is the key piece.',
              },
              {
                label: 'Think of it as a sign of respect:',
                text: "You're stepping into a place of worship, not just a sightseeing stop.",
              },
            ],
          },
          { type: 'h3', text: 'A note for women' },
          {
            type: 'p',
            text: "In keeping with Balinese temple custom, women who are menstruating are asked not to enter temples. If you're planning a visit to Tirta Empul, including the cleansing ritual, it helps to keep this in mind when choosing your date.",
          },
          {
            type: 'p',
            text: "You're welcome to mention it to your driver privately, so your route can be adjusted without any fuss.",
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day Tour With a Local Driver',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "You don't need to memorize every detail. Our local drivers can remind you about timing, weather, and temple customs along the way.",
          },
          {
            type: 'p',
            text: "When you're ready, [book an Ubud day tour with GoUbudTrip](/) and let us help you plan a relaxed, respectful day.",
          },
        ],
      },
    ],
    contentId: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'The short version: reach Tegallalang Rice Terrace and Tirta Empul around 8 or 9 a.m., and no later than 9:30. In the rainy season, consider skipping Kintamani, and for temple visits, plan on wearing a sarong.',
          },
          {
            type: 'p',
            text: 'From our daily experience guiding travelers around Ubud, these small details can change how your whole day feels. Here is what we tell our own guests.',
          },
        ],
      },
      {
        heading: 'Best Time to Visit Tegallalang Rice Terrace and Tirta Empul',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'For both of these popular spots, morning is the most comfortable time to arrive. Aim for 8 or 9 a.m., or 9:30 at the latest.',
          },
          {
            type: 'ul',
            items: [
              { label: 'Fewer people:', text: "It's not too crowded yet." },
              {
                label: 'A more natural feel:',
                text: 'With a quieter atmosphere, the scenery feels more like itself.',
              },
              {
                label: 'An easier cleansing ritual:',
                text: "If you'd like to take part at Tirta Empul, this window is more comfortable for it.",
              },
            ],
          },
          { type: 'h3', text: 'Planning your morning' },
          {
            type: 'p',
            text: 'If these two places are on your list, build the start of your day around them. A [private Ubud custom day trip](/custom-tour) lets you set your pickup so you can arrive in that morning window.',
          },
        ],
      },
      {
        heading: 'Visiting Ubud in Rainy Season',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "If it's the rainy season, we usually suggest avoiding the Kintamani area. Kintamani is known for its volcano and lake views, but rain often brings heavy fog up there.",
          },
          {
            type: 'ul',
            items: [
              {
                label: 'The view may disappear:',
                text: 'Fog can hide both the volcano and the lake.',
              },
              {
                label: 'Your time matters:',
                text: 'You could make the trip up and not see the scenery you came for.',
              },
            ],
          },
          {
            type: 'p',
            text: 'If Kintamani is high on your wish list, talk to your driver about the weather before you set off.',
          },
        ],
      },
      {
        heading: 'Tirta Empul Dress Code and Temple Etiquette',
        paragraphs: [],
        blocks: [
          {
            type: 'image',
            src: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1797848171/balinese-temple-sarong-dress-code-ubud-driver.png',
            alt: 'Local Ubud driver with guests wearing traditional Balinese sarongs at a sacred temple gate',
            caption: 'Wearing traditional Balinese sarongs before entering a sacred temple in Ubud.',
          },
          {
            type: 'p',
            text: "Temples around Ubud are sacred places, so there are a few customs to respect before you go in. The good news is that they're simple.",
          },
          { type: 'h3', text: 'What to wear' },
          {
            type: 'ul',
            items: [
              {
                label: 'Wear a sarong:',
                text: 'Balinese temple attire is required, and the sarong is the key piece.',
              },
              {
                label: 'Think of it as a sign of respect:',
                text: "You're stepping into a place of worship, not just a sightseeing stop.",
              },
            ],
          },
          { type: 'h3', text: 'A note for women' },
          {
            type: 'p',
            text: "In keeping with Balinese temple custom, women who are menstruating are asked not to enter temples. If you're planning a visit to Tirta Empul, including the cleansing ritual, it helps to keep this in mind when choosing your date.",
          },
          {
            type: 'p',
            text: "You're welcome to mention it to your driver privately, so your route can be adjusted without any fuss.",
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day Tour With a Local Driver',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "You don't need to memorize every detail. Our local drivers can remind you about timing, weather, and temple customs along the way.",
          },
          {
            type: 'p',
            text: "When you're ready, [book an Ubud day tour with GoUbudTrip](/) and let us help you plan a relaxed, respectful day.",
          },
        ],
      },
    ],
  },
  {
    id: 'ubud-day-tour-best-start-time-route',
    slug: 'ubud-day-tour-best-start-time-route',
    title: 'Ubud Day Tour: When to Leave and Which Route Works Best',
    titleId: 'Ubud Day Tour: When to Leave and Which Route Works Best',
    seoTitle: 'Ubud Day Tour: Best Start Time & Route Guide',
    metaDescription:
      "Planning an Ubud day tour? See the best pickup time from South Bali and how our stop order changes if you're staying in Ubud. Tips from local drivers.",
    metaDescriptionId:
      "Planning an Ubud day tour? See the best pickup time from South Bali and how our stop order changes if you're staying in Ubud. Tips from local drivers.",
    category: 'Local Travel Tips',
    categoryId: 'Local Travel Tips',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    author: 'GoUbudTrip Local Team',
    readTime: '4 min read',
    readTimeId: '4 min read',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1797848798/ubud-day-tour-tegallalang-rice-terrace-local-driver.png',
    imageAlt:
      'Local Ubud driver with guests at Tegalalang Rice Terrace during an Ubud day tour',
    excerpt:
      'Staying in Kuta, Legian, Seminyak or Canggu? Plan your pickup for 7:00 or 8:00 AM, so you can avoid the traffic jams and enjoy a more comfortable drive.',
    excerptId:
      'Staying in Kuta, Legian, Seminyak or Canggu? Plan your pickup for 7:00 or 8:00 AM, so you can avoid the traffic jams and enjoy a more comfortable drive.',
    relatedTourSlug: 'half-day-bali-tour',
    relatedTourId: 'half-day-bali-temple-waterfall-terraces',
    content: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Staying in Kuta, Legian, Seminyak or Canggu? Plan your pickup for 7:00 or 8:00 AM, so you can avoid the traffic jams and enjoy a more comfortable drive.',
          },
          {
            type: 'p',
            text: "The best route then depends on where you wake up. From South Bali, we usually finish at a rice terrace, but if you're already staying in Ubud, we usually start there.",
          },
        ],
      },
      {
        heading: 'Best Time to Visit Ubud on a Day Trip: Start Early',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Based on our daily experience driving guests around Ubud, 7:00 or 8:00 AM is the ideal time to set off from the south. It's a simple choice that can make the whole ride feel much easier.",
          },
          {
            type: 'p',
            text: 'So enjoy your coffee, but try not to leave the hotel too late. Your Ubud tour will begin on a far more relaxed note.',
          },
        ],
      },
      {
        heading: 'Ubud Tour Route from South Bali',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "If we're picking you up in Kuta, Legian, Seminyak, Canggu or a nearby southern area, we usually begin with one of the cultural or nature stops. The rice terrace comes last.",
          },
          { type: 'h3', text: 'Suggested order of stops' },
          {
            type: 'ul',
            items: [
              { text: 'Pickup from your hotel in South Bali at 7:00 or 8:00 AM' },
              {
                text: 'First visit: a scenic waterfall near Ubud, a village temple or a traditional Balinese house',
              },
              { text: 'Last stop: a rice terrace' },
              { text: 'Drive back to your hotel in South Bali' },
            ],
          },
          {
            type: 'p',
            text: 'This gives your day a clear flow. You head out early, start exploring, and save the green rice terrace views for the final visit before the drive back.',
          },
        ],
      },
      {
        heading: "Ubud Itinerary If You're Staying in Ubud",
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Staying in Ubud changes the plan. In this case, we usually take guests to Tegalalang Rice Terrace first.',
          },
          { type: 'h3', text: 'Suggested order of stops' },
          {
            type: 'ul',
            items: [
              { text: 'First stop: Tegalalang Rice Terrace' },
              { text: 'Next: a temple or a coffee plantation' },
              { text: 'Last stop: a waterfall, if it fits your plan' },
              { text: 'Drive back to your accommodation in Ubud' },
            ],
          },
          {
            type: 'p',
            text: 'Think of this as a practical starting point rather than a strict schedule. It shows how we normally arrange the day when your hotel is already in the Ubud area.',
          },
        ],
      },
      {
        heading: 'How to Choose Between These Ubud Tours',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Start with one question: where are you sleeping the night before? Your answer shapes which [Ubud day tour](/) route makes the most sense.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Staying in South Bali:',
                text: 'leave at 7:00 or 8:00 AM and finish at a rice terrace.',
              },
              {
                label: 'Staying in Ubud:',
                text: 'begin at Tegalalang Rice Terrace, then continue to a temple or coffee plantation, with a waterfall as a possible final stop.',
              },
            ],
          },
          {
            type: 'p',
            text: "When you contact a driver, share your hotel area and the places you'd most like to see. That makes it much easier to talk through your day.",
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day Tour with GoUbudTrip',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Whether you're coming up from the coast or already enjoying a few nights in Ubud, we'd be happy to help you work out a comfortable route. Tell us where you're staying and what you're curious to see.",
          },
          {
            type: 'p',
            text: "Whenever you're ready, you're welcome to explore [private Ubud tours with GoUbudTrip](/). No rush, just start with your hotel area and your wish list.",
          },
        ],
      },
    ],
    contentId: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Staying in Kuta, Legian, Seminyak or Canggu? Plan your pickup for 7:00 or 8:00 AM, so you can avoid the traffic jams and enjoy a more comfortable drive.',
          },
          {
            type: 'p',
            text: "The best route then depends on where you wake up. From South Bali, we usually finish at a rice terrace, but if you're already staying in Ubud, we usually start there.",
          },
        ],
      },
      {
        heading: 'Best Time to Visit Ubud on a Day Trip: Start Early',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Based on our daily experience driving guests around Ubud, 7:00 or 8:00 AM is the ideal time to set off from the south. It's a simple choice that can make the whole ride feel much easier.",
          },
          {
            type: 'p',
            text: 'So enjoy your coffee, but try not to leave the hotel too late. Your Ubud tour will begin on a far more relaxed note.',
          },
        ],
      },
      {
        heading: 'Ubud Tour Route from South Bali',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "If we're picking you up in Kuta, Legian, Seminyak, Canggu or a nearby southern area, we usually begin with one of the cultural or nature stops. The rice terrace comes last.",
          },
          { type: 'h3', text: 'Suggested order of stops' },
          {
            type: 'ul',
            items: [
              { text: 'Pickup from your hotel in South Bali at 7:00 or 8:00 AM' },
              {
                text: 'First visit: a scenic waterfall near Ubud, a village temple or a traditional Balinese house',
              },
              { text: 'Last stop: a rice terrace' },
              { text: 'Drive back to your hotel in South Bali' },
            ],
          },
          {
            type: 'p',
            text: 'This gives your day a clear flow. You head out early, start exploring, and save the green rice terrace views for the final visit before the drive back.',
          },
        ],
      },
      {
        heading: "Ubud Itinerary If You're Staying in Ubud",
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Staying in Ubud changes the plan. In this case, we usually take guests to Tegalalang Rice Terrace first.',
          },
          { type: 'h3', text: 'Suggested order of stops' },
          {
            type: 'ul',
            items: [
              { text: 'First stop: Tegalalang Rice Terrace' },
              { text: 'Next: a temple or a coffee plantation' },
              { text: 'Last stop: a waterfall, if it fits your plan' },
              { text: 'Drive back to your accommodation in Ubud' },
            ],
          },
          {
            type: 'p',
            text: 'Think of this as a practical starting point rather than a strict schedule. It shows how we normally arrange the day when your hotel is already in the Ubud area.',
          },
        ],
      },
      {
        heading: 'How to Choose Between These Ubud Tours',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Start with one question: where are you sleeping the night before? Your answer shapes which [Ubud day tour](/) route makes the most sense.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Staying in South Bali:',
                text: 'leave at 7:00 or 8:00 AM and finish at a rice terrace.',
              },
              {
                label: 'Staying in Ubud:',
                text: 'begin at Tegalalang Rice Terrace, then continue to a temple or coffee plantation, with a waterfall as a possible final stop.',
              },
            ],
          },
          {
            type: 'p',
            text: "When you contact a driver, share your hotel area and the places you'd most like to see. That makes it much easier to talk through your day.",
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day Tour with GoUbudTrip',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Whether you're coming up from the coast or already enjoying a few nights in Ubud, we'd be happy to help you work out a comfortable route. Tell us where you're staying and what you're curious to see.",
          },
          {
            type: 'p',
            text: "Whenever you're ready, you're welcome to explore [private Ubud tours with GoUbudTrip](/). No rush, just start with your hotel area and your wish list.",
          },
        ],
      },
    ],
  },
  {
    id: 'private-ubud-custom-day-trip-families-small-groups',
    slug: 'private-ubud-custom-day-trip-families-small-groups',
    title: 'Private Ubud Custom Day Trip for Families and Small Groups',
    titleId: 'Private Ubud Custom Day Trip for Families and Small Groups',
    seoTitle: 'Private Ubud Custom Day Trip for Families & Small Groups',
    metaDescription:
      'Plan a private Ubud day trip your way: flexible route, early starts to beat traffic, and easy options for kids and grandparents. Ask GoUbudTrip.',
    metaDescriptionId:
      'Plan a private Ubud day trip your way: flexible route, early starts to beat traffic, and easy options for kids and grandparents. Ask GoUbudTrip.',
    category: 'Local Travel Tips',
    categoryId: 'Local Travel Tips',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    author: 'GoUbudTrip Local Team',
    readTime: '5 min read',
    readTimeId: '5 min read',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795162357/tegalalang-rice-terraces-aerial-view-ubud.png',
    imageAlt:
      'Aerial panoramic view of iconic Tegalalang Rice Terraces and Subak irrigation valleys in Ubud',
    excerpt:
      'Yes, you can spend a full day in Ubud at your own pace, on a route built around your family or group. We usually combine Balinese tradition, culture and scenery, then adjust the plan to suit you.',
    excerptId:
      'Yes, you can spend a full day in Ubud at your own pace, on a route built around your family or group. We usually combine Balinese tradition, culture and scenery, then adjust the plan to suit you.',
    relatedTourSlug: 'half-day-bali-tour',
    relatedTourId: 'half-day-bali-temple-waterfall-terraces',
    content: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Yes, you can spend a full day in Ubud at your own pace, on a route built around your family or group. We usually combine Balinese tradition, culture and scenery, then adjust the plan to suit you.',
          },
          {
            type: 'p',
            text: "Starting around 7 AM helps you avoid traffic, and we can swap out stair-heavy stops if you're travelling with young children or older relatives.",
          },
        ],
      },
      {
        heading: 'Custom Ubud Tour: The Route We Usually Suggest',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'From our experience, these highlights give first-time visitors a memorable picture of Ubud. Think of them as a starting point, not a fixed schedule.',
          },
          {
            type: 'ul',
            items: [
              { text: 'A Balinese family home' },
              { text: 'An archaeological site' },
              { text: 'Central Ubud' },
              { text: 'Rice terraces' },
              { text: 'A waterfall' },
            ],
          },
          { type: 'h3', text: 'Step inside a Balinese home' },
          {
            type: 'p',
            text: "We like to take guests to a local family's house. You'll see traditional Balinese architecture and learn how the layout of the compound is tied to ideas about energy.",
          },
          { type: 'h3', text: 'History, town life and scenery' },
          {
            type: 'p',
            text: 'An archaeological site adds some history to the day, and a look at central Ubud gives you a feel for the town itself. The rice terraces and a waterfall bring in the scenery many travellers come here for.',
          },
          {
            type: 'image',
            src: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1797851267/private-ubud-custom-day-trip-small-group-balinese-culture.png',
            alt: 'Local Ubud driver with a small group of travelers wearing traditional sarongs at a Balinese cultural site during a private custom day trip',
            caption:
              'Exploring Balinese culture and sacred sites at a relaxed pace with a small group.',
            maxWidth: 450,
          },
        ],
      },
      {
        heading: 'A Flexible Ubud Itinerary That Works Around You',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Have a place in mind, or something you'd rather skip? Tell us, and we can rework the route.",
          },
          { type: 'h3', text: 'What time should you start?' },
          {
            type: 'p',
            text: "Traffic is the most common problem on the road, so we recommend leaving early, at around 7 AM. If your family isn't made of early risers, a later pick-up can be arranged too.",
          },
          { type: 'h3', text: 'What about pushy vendors?' },
          {
            type: 'p',
            text: 'Some sellers can be persistent. We give our guests advice on how to handle them beforehand, and our team can step in and help.',
          },
        ],
      },
      {
        heading: 'Private Ubud Tour for Family: Kids and Grandparents',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "With young children or older travellers, we don't like to take chances. We adjust the day so nobody has to struggle to keep up.",
          },
          { type: 'h3', text: 'Skip the long staircases' },
          {
            type: 'p',
            text: 'Reaching some waterfalls can mean walking as many as 300 steps. Instead, we can take you somewhere you can enjoy the waterfall view from above.',
          },
          { type: 'h3', text: 'Gentler stops to consider' },
          {
            type: 'ul',
            items: [
              {
                label: 'A little culture:',
                text: 'a historic sacred site, so you still get a sense of local tradition.',
              },
              {
                label: 'Animals around Ubud:',
                text: 'an elephant park or another wildlife attraction.',
              },
              {
                label: 'Butterfly park:',
                text: 'another option we often mention for families.',
              },
            ],
          },
          { type: 'h3', text: 'Comfort and safety in the car' },
          {
            type: 'p',
            text: 'Our cars are air-conditioned and have seat belts. Let us know the ages in your group and any mobility concerns before the trip, so we can plan with them in mind.',
          },
        ],
      },
      {
        heading: 'Quick Tips Before You Go',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              { text: 'Start around 7 AM if you can.' },
              { text: 'Tell us if anyone finds stairs difficult.' },
              { text: 'Share your must-sees so we can build the route around them.' },
              { text: 'Ask us how to deal with street vendors.' },
            ],
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day With GoUbudTrip',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Tell us who's coming, what you'd love to see and when you'd like to be picked up. We'll help you shape a day that suits your group on a [private Ubud custom day trip](/custom-tour).",
          },
          {
            type: 'p',
            text: "When you're ready, send us a message through GoUbudTrip to talk through your [custom trip](/custom-tour). Questions are welcome, even if you're still deciding.",
          },
        ],
      },
    ],
    contentId: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Yes, you can spend a full day in Ubud at your own pace, on a route built around your family or group. We usually combine Balinese tradition, culture and scenery, then adjust the plan to suit you.',
          },
          {
            type: 'p',
            text: "Starting around 7 AM helps you avoid traffic, and we can swap out stair-heavy stops if you're travelling with young children or older relatives.",
          },
        ],
      },
      {
        heading: 'Custom Ubud Tour: The Route We Usually Suggest',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'From our experience, these highlights give first-time visitors a memorable picture of Ubud. Think of them as a starting point, not a fixed schedule.',
          },
          {
            type: 'ul',
            items: [
              { text: 'A Balinese family home' },
              { text: 'An archaeological site' },
              { text: 'Central Ubud' },
              { text: 'Rice terraces' },
              { text: 'A waterfall' },
            ],
          },
          { type: 'h3', text: 'Step inside a Balinese home' },
          {
            type: 'p',
            text: "We like to take guests to a local family's house. You'll see traditional Balinese architecture and learn how the layout of the compound is tied to ideas about energy.",
          },
          { type: 'h3', text: 'History, town life and scenery' },
          {
            type: 'p',
            text: 'An archaeological site adds some history to the day, and a look at central Ubud gives you a feel for the town itself. The rice terraces and a waterfall bring in the scenery many travellers come here for.',
          },
          {
            type: 'image',
            src: 'https://res.cloudinary.com/di6ziqvtp/image/upload/v1797851267/private-ubud-custom-day-trip-small-group-balinese-culture.png',
            alt: 'Local Ubud driver with a small group of travelers wearing traditional sarongs at a Balinese cultural site during a private custom day trip',
            caption:
              'Exploring Balinese culture and sacred sites at a relaxed pace with a small group.',
            maxWidth: 450,
          },
        ],
      },
      {
        heading: 'A Flexible Ubud Itinerary That Works Around You',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Have a place in mind, or something you'd rather skip? Tell us, and we can rework the route.",
          },
          { type: 'h3', text: 'What time should you start?' },
          {
            type: 'p',
            text: "Traffic is the most common problem on the road, so we recommend leaving early, at around 7 AM. If your family isn't made of early risers, a later pick-up can be arranged too.",
          },
          { type: 'h3', text: 'What about pushy vendors?' },
          {
            type: 'p',
            text: 'Some sellers can be persistent. We give our guests advice on how to handle them beforehand, and our team can step in and help.',
          },
        ],
      },
      {
        heading: 'Private Ubud Tour for Family: Kids and Grandparents',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "With young children or older travellers, we don't like to take chances. We adjust the day so nobody has to struggle to keep up.",
          },
          { type: 'h3', text: 'Skip the long staircases' },
          {
            type: 'p',
            text: 'Reaching some waterfalls can mean walking as many as 300 steps. Instead, we can take you somewhere you can enjoy the waterfall view from above.',
          },
          { type: 'h3', text: 'Gentler stops to consider' },
          {
            type: 'ul',
            items: [
              {
                label: 'A little culture:',
                text: 'a historic sacred site, so you still get a sense of local tradition.',
              },
              {
                label: 'Animals around Ubud:',
                text: 'an elephant park or another wildlife attraction.',
              },
              {
                label: 'Butterfly park:',
                text: 'another option we often mention for families.',
              },
            ],
          },
          { type: 'h3', text: 'Comfort and safety in the car' },
          {
            type: 'p',
            text: 'Our cars are air-conditioned and have seat belts. Let us know the ages in your group and any mobility concerns before the trip, so we can plan with them in mind.',
          },
        ],
      },
      {
        heading: 'Quick Tips Before You Go',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              { text: 'Start around 7 AM if you can.' },
              { text: 'Tell us if anyone finds stairs difficult.' },
              { text: 'Share your must-sees so we can build the route around them.' },
              { text: 'Ask us how to deal with street vendors.' },
            ],
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Day With GoUbudTrip',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Tell us who's coming, what you'd love to see and when you'd like to be picked up. We'll help you shape a day that suits your group on a [private Ubud custom day trip](/custom-tour).",
          },
          {
            type: 'p',
            text: "When you're ready, send us a message through GoUbudTrip to talk through your [custom trip](/custom-tour). Questions are welcome, even if you're still deciding.",
          },
        ],
      },
    ],
  },
  {
    id: 'how-to-choose-half-day-tour-vs-custom-tour-ubud',
    slug: 'how-to-choose-half-day-tour-vs-custom-tour-ubud',
    title: "Half Day Tour vs. Custom Tour in Ubud: A Local Driver's Guide",
    titleId: 'Half Day Tour vs Custom Tour Ubud: Panduan Driver Lokal',
    seoTitle: "Half Day Tour vs Custom Tour Ubud: Local Driver's Guide",
    metaDescription:
      'Not sure whether to book an Ubud half day tour or a custom tour? Compare duration, inclusions, pickup times, and route flexibility from local Bali drivers.',
    metaDescriptionId:
      'Bingung pilih half day tour atau custom tour di Ubud? Bandingkan durasi, fasilitas, jam jemput, dan fleksibilitas rute langsung dari driver lokal Bali.',
    category: 'Local Travel Tips',
    categoryId: 'Tips Wisata Lokal',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    author: 'GoUbudTrip Local Team',
    readTime: '5 min read',
    readTimeId: '5 menit baca',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1798545921/380eb88f-10a9-46c8-96d2-864b902f40d7.png',
    imageAlt:
      'Pak Ketut, a local Balinese tour guide from GoUbudTrip, guiding travelers during a private Ubud tour',
    imagePosition: 'lower',
    excerpt:
      'Every week, guests ask us the same practical question before landing in Bali: should I book a fixed Half Day Tour or build a Custom Tour? Here is an honest breakdown from the local team driving these routes every day.',
    excerptId:
      'Setiap minggu banyak tamu menanyakan hal yang sama sebelum tiba di Bali: lebih cocok ambil Half Day Tour atau menyusun Custom Tour sendiri? Berikut perbandingan jujur dari tim driver lokal kami.',
    relatedTourSlug: 'half-day-bali-tour',
    relatedTourId: 'half-day-bali-temple-waterfall-terraces',
    content: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: "Every week, guests ask us the same practical question before landing in Bali: should I book a fixed half day tour or build a full private itinerary around my own list? From our daily experience driving across Gianyar and Ubud, the right answer comes down to three things: how many hours you actually have, where you are sleeping the night before, and how much you want to adjust stops along the way.",
          },
          {
            type: 'p',
            text: 'Instead of pushing everyone toward the longest trip, here is the honest comparison our local Balinese hosts share when guests message us.',
          },
        ],
      },
      {
        heading: 'When an Ubud Half Day Tour Makes the Most Sense',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Our [Ubud half day tour](/half-day-bali-tour) is designed specifically for travelers with a shorter window—usually 4 to 5 hours door to door—who still want to experience Ubud’s core heritage and scenery without feeling rushed or spending the entire day in the car.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Fixed, balanced highlights:',
                text: 'One historic village temple (dating back to 944 AD), Tegenungan Waterfall, and the Subak valleys of Tegalalang Rice Terraces.',
              },
              {
                label: 'Clear pickup windows:',
                text: 'Choose from 08:00 AM, 09:00 AM, or 01:00 PM pickup from Ubud, Kuta, Legian, Seminyak, Canggu, Nusa Dua, or Uluwatu.',
              },
              {
                label: 'Transparent inclusions:',
                text: 'Net pricing ($40 per person for 2–10 guests, or $55 solo) already covers entry tickets to those three stops, a private air-conditioned car, English-speaking local driver/host, fuel, parking fees, mineral water, and a sarong for the temple visit. Lunch and personal expenses are excluded.',
              },
            ],
          },
          {
            type: 'p',
            text: 'In practice, morning pickups (08:00 or 09:00 AM) feel cooler and quieter at both the village temple and Tegalalang. The 01:00 PM slot works well if you arrived late the night before or want a slow hotel breakfast first.',
          },
        ],
      },
      {
        heading: 'When a Private Custom Tour Is the Better Fit',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'If you already have a wish list—say you want to skip stair-heavy waterfalls, linger over lunch, visit a specific temple, or combine cultural stops with activities like ATV, spa, or coffee tasting—a [private custom tour in Ubud](/custom-tour) gives you full control over pacing and route order.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Flexible charter durations:',
                text: 'Choose a half-day charter (4–5 hours), a full-day private charter (8–10 hours), or an extended day up to 12 hours.',
              },
              {
                label: 'Route built around your hotel:',
                text: 'Staying in South Bali versus central Ubud changes the smartest stop order to avoid traffic bottlenecks.',
              },
              {
                label: 'Family and mobility friendly:',
                text: 'Traveling with young children or older relatives? We can swap steep staircases for scenic viewpoints, gentler sacred sites, or relaxed town stops.',
              },
            ],
          },
          {
            type: 'p',
            text: 'A [custom tour](/custom-tour) is also the better choice whenever you want to leave at a specific time (for example, 07:00 AM from South Bali to stay ahead of traffic) rather than sticking to standard departure slots.',
          },
        ],
      },
      {
        heading: 'Quick Comparison: Half Day Tour vs. Custom Tour',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              {
                label: 'Best for short schedules (4–5 hrs):',
                text: 'Book the [Half Day Bali Tour](/half-day-bali-tour) if you want three classic stops bundled with entrance tickets ready to go.',
              },
              {
                label: 'Best for personalized pace (4–12 hrs):',
                text: 'Choose a [custom tour](/custom-tour) when you want to pick your own stops, add activities, or adapt the day for kids and grandparents.',
              },
              {
                label: 'Privacy & comfort:',
                text: 'Both options are 100% private—never shared with strangers—with an air-conditioned vehicle and a local English-speaking Balinese driver.',
              },
              {
                label: 'Booking & cancellation transparency:',
                text: 'Both come with net tax-inclusive pricing and no hidden fees. Cancellations made 48 hours before departure receive a 100% refund, while same-day cancellations incur a 100% fee.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Honest Advice From Local Drivers Before You Decide',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'We generally advise guests not to squeeze five or six locations into a half-day window—driving times around Ubud fluctuate with ceremonies and midday traffic, and rushing turns a great trip into a checklist. If your day only has 4 to 5 hours, three well-chosen highlights will always leave you with better memories than six hurried photo stops.',
          },
          {
            type: 'p',
            text: 'Conversely, do not overpay for a 10-hour charter on a jet-lagged arrival afternoon when a focused half-day morning or afternoon loop covers everything you genuinely want to see.',
          },
        ],
      },
      {
        heading: 'How to Choose Your Trip Today',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Want an easy, ticket-included introduction to Ubud’s temple, waterfall, and rice terraces? Start with our [Half Day Bali Tour](/half-day-bali-tour). Ready to map out your own mix of stops, timing, and optional add-ons with our local team? Build your itinerary on our [custom tour](/custom-tour) page—we are always happy to review your route and suggest practical adjustments before you book.',
          },
        ],
      },
    ],
    contentId: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Setiap minggu banyak tamu menanyakan hal yang sama sebelum tiba di Bali: sebaiknya memilih half day tour dengan rute siap pakai, atau menyusun jadwal privat sendiri? Berdasarkan pengalaman tim driver lokal kami di lapangan setiap hari di kawasan Ubud dan Gianyar, jawabannya bergantung pada tiga hal utama: berapa jam waktu luang Anda, di mana lokasi menginap Anda, dan seberapa fleksibel rute yang Anda inginkan.',
          },
          {
            type: 'p',
            text: 'Alih-alih langsung menyarankan paket terlama, berikut perbandingan jujur dari host lokal Bali kami agar Anda bisa memilih opsi yang paling pas.',
          },
        ],
      },
      {
        heading: 'Kapan Half Day Tour Ubud Menjadi Pilihan Terbaik?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Paket [half day tour Ubud](/half-day-bali-tour) dirancang khusus untuk wisatawan dengan jadwal terbatas—sekitar 4 sampai 5 jam perjalanan—yang tetap ingin menikmati ikon budaya dan alam Ubud tanpa terburu-buru atau menghabiskan seharian penuh di jalan.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Rute ringkas dan seimbang:',
                text: 'Mengunjungi pura desa kuno tahun 944 M, Air Terjun Tegenungan, serta hamparan Terasering Sawah Tegalalang dan sistem irigasi Subak.',
              },
              {
                label: 'Pilihan jam jemput jelas:',
                text: 'Tersedia slot 08:00 pagi, 09:00 pagi, atau 13:00 siang dari area Ubud, Kuta, Legian, Seminyak, Canggu, Nusa Dua, hingga Uluwatu.',
              },
              {
                label: 'Harga & fasilitas transparan:',
                text: 'Tarif bersih ($40 per orang untuk 2–10 tamu, atau $55 untuk solo) sudah mencakup tiket masuk ketiga destinasi, mobil AC privat, driver lokal berbahasa Inggris, BBM, parkir, air mineral, dan sarung untuk masuk pura. Makan siang dan pengeluaran pribadi tidak termasuk.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Di lapangan, jam jemput pagi (08:00 atau 09:00) terasa paling sejuk dan lengang di area pura desa maupun Tegalalang. Sementara slot 13:00 cocok jika Anda baru tiba malam sebelumnya atau ingin menikmati sarapan santai di hotel terlebih dahulu.',
          },
        ],
      },
      {
        heading: 'Kapan Sebaiknya Memilih Custom Tour Privat?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Jika Anda sudah memiliki daftar destinasi impian sendiri—misalnya ingin menghindari tangga curam di air terjun, makan siang lebih lama, mengunjungi pura tertentu, atau menggabungkan wisata budaya dengan aktivitas tambahan seperti ATV, spa, atau mencicipi kopi—maka [custom tour Ubud](/custom-tour) memberi kebebasan penuh atas urutan rute dan ritme perjalanan.',
          },
          {
            type: 'ul',
            items: [
              {
                label: 'Durasi charter fleksibel:',
                text: 'Pilih durasi half-day (4–5 jam), full-day privat (8–10 jam), atau extended day hingga 12 jam.',
              },
              {
                label: 'Urutan rute mengikuti lokasi hotel:',
                text: 'Berangkat dari Bali Selatan vs menginap di pusat Ubud memerlukan urutan pemberhentian berbeda agar terhindar dari kepadatan lalu lintas.',
              },
              {
                label: 'Ramah keluarga & mobilitas:',
                text: 'Bepergian bersama anak kecil atau orang tua? Kami bisa mengganti jalur bertangga tinggi dengan sudut pandang yang lebih landai atau situs budaya yang lebih santai.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Memilih [paket custom tour privat](/custom-tour) juga lebih tepat apabila Anda ingin menentukan jam berangkat sendiri (misalnya pukul 07:00 pagi dari Bali Selatan untuk mendahului kemacetan).',
          },
        ],
      },
      {
        heading: 'Perbandingan Singkat: Half Day Tour vs Custom Tour',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              {
                label: 'Cocok untuk waktu singkat (4–5 jam):',
                text: 'Pilih [Half Day Bali Tour](/half-day-bali-tour) jika Anda menginginkan tiga destinasi klasik yang tiket masuknya sudah langsung diurus.',
              },
              {
                label: 'Cocok untuk jadwal personal (4–12 jam):',
                text: 'Pilih [custom tour](/custom-tour) bila Anda ingin menentukan sendiri tujuan wisata, menambahkan aktivitas, atau menyesuaikan ritme untuk keluarga.',
              },
              {
                label: 'Privasi & kenyamanan:',
                text: 'Kedua opsi bersifat 100% privat—tidak digabung tamu lain—dengan mobil ber-AC dan driver lokal Bali berbahasa Inggris.',
              },
              {
                label: 'Kebijakan transparan:',
                text: 'Harga sudah bersih termasuk pajak tanpa biaya tersembunyi. Pembatalan 48 jam sebelum keberangkatan mendapatkan pengembalian dana penuh (100% refund), sedangkan pembatalan pada hari H dikenakan biaya 100%.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Saran Jujur dari Driver Lokal Sebelum Memesan',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Kami biasanya menyarankan tamu agar tidak memaksakan lima atau enam lokasi dalam durasi setengah hari—waktu tempuh di sekitar Ubud bisa berubah karena upacara adat dan arus lalu lintas siang hari. Dengan waktu 4 hingga 5 jam, tiga destinasi pilihan yang dinikmati santai selalu memberikan kenangan lebih baik dibanding tergesa-gesa mengejar foto.',
          },
          {
            type: 'p',
            text: 'Sebaliknya, Anda juga tidak perlu mengambil charter 10 jam di hari kedatangan yang masih lelah jika rute setengah hari sudah cukup mewakili tempat yang ingin Anda lihat.',
          },
        ],
      },
      {
        heading: 'Pilih Rute Perjalanan Anda Sekarang',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Ingin pengenalan praktis ke pura desa, air terjun, dan terasering sawah Ubud lengkap dengan tiket masuk? Mulai dari [Half Day Bali Tour](/half-day-bali-tour). Ingin menyusun sendiri kombinasi destinasi, jam jemput, dan aktivitas tambahan bersama tim lokal kami? Rencanakan langsung di halaman [custom tour](/custom-tour)—kami siap meninjau rute Anda dan memberi saran praktis sebelum keberangkatan.',
          },
        ],
      },
    ],
  },
  {
    id: 'ubud-half-day-tour-routes-timing-local-tips',
    slug: 'ubud-half-day-tour-routes-timing-local-tips',
    title: 'Ubud Half Day Tour: How to See Ubud When You’re Short on Time',
    titleId: 'Ubud Half Day Tour: How to See Ubud When You’re Short on Time',
    seoTitle: 'Ubud Half Day Tour: Routes, Timing & Local Tips',
    metaDescription:
      'Short on time? Our Ubud half day tour covers temples, a waterfall and more, with flexible timing for Kuta, south Bali and airport guests.',
    metaDescriptionId:
      'Short on time? Our Ubud half day tour covers temples, a waterfall and more, with flexible timing for Kuta, south Bali and airport guests.',
    category: 'Local Travel Tips',
    categoryId: 'Local Travel Tips',
    datePublished: '2027-01-01',
    dateModified: '2027-01-01',
    author: 'GoUbudTrip Local Team',
    readTime: '4 min read',
    readTimeId: '4 min read',
    image:
      'https://res.cloudinary.com/di6ziqvtp/image/upload/v1798545438/ubud-half-day-tour-local-guide-temple-visit.png',
    imageAlt:
      'A traveler wearing a temple sash with a friendly Balinese local guide during an Ubud half day tour',
    imagePosition: 'upper',
    excerpt:
      'Only have a few hours to spare? An Ubud half day tour can work well, even if you’ve just landed, have a flight to catch or are staying down in Kuta.',
    excerptId:
      'Only have a few hours to spare? An Ubud half day tour can work well, even if you’ve just landed, have a flight to catch or are staying down in Kuta.',
    relatedTourSlug: 'half-day-bali-tour',
    relatedTourId: 'half-day-bali-temple-waterfall-terraces',
    content: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Only have a few hours to spare? An Ubud half day tour can work well, even if you’ve just landed, have a flight to catch or are staying down in Kuta.',
          },
          {
            type: 'p',
            text: 'Based on our daily experience driving guests around Ubud, four to five hours is often enough for a taste of local life, culture and nature. The key is a plan that fits your schedule.',
          },
        ],
      },
      {
        heading: 'What Can You See on a Half Day Bali Tour?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'We keep the route simple and flexible. These are the stops we usually suggest:',
          },
          {
            type: 'ul',
            items: [
              {
                text: 'A traditional Balinese house, for a closer look at how local families live.',
              },
              {
                text: 'A temple (pura), an important part of daily life in Bali.',
              },
              {
                text: 'A kopi luwak tasting, if you’d like to try it.',
              },
              {
                text: 'A waterfall, for some fresh air and greenery.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Have something particular in mind? Tell us, and we can adjust the day around you. You can see how we arrange our [Ubud half day tour](/half-day-bali-tour) before you decide.',
          },
        ],
      },
      {
        heading: 'The Best Time for a Short Ubud Itinerary',
        paragraphs: [],
        blocks: [
          { type: 'h3', text: 'Morning departure (our recommendation)' },
          {
            type: 'p',
            text: 'We like to set off at 7:00 am, or 8:00 am at the latest. With this schedule, we usually head back at around 3:00 pm.',
          },
          { type: 'h3', text: 'Afternoon departure' },
          {
            type: 'p',
            text: 'Not a morning person, or busy until lunch? We can start at around 1:00 pm and finish at about 5:00 or 6:00 pm, depending on traffic.',
          },
        ],
      },
      {
        heading: 'Can You Join From Kuta or South Bali?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Yes, you can. If you’re staying in Kuta or elsewhere in the south, we recommend leaving at 7:00 or 8:00 am at the latest.',
          },
          {
            type: 'p',
            text: 'Traffic in Bali can be hard to predict. We stay flexible and don’t watch the clock too strictly when the roads slow us down.',
          },
        ],
      },
      {
        heading: 'Arriving at or Leaving From the Airport?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'If you’ve just landed and have some time to fill, we can arrange your tour straight from the airport.',
          },
          {
            type: 'p',
            text: 'Flying out later? We can also finish your tour with an airport drop-off. Just share your flight time and plans, so our team can work out a schedule that fits.',
          },
        ],
      },
      {
        heading: 'Quick Tips Before You Book',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              { text: 'Choose a morning start if you can.' },
              {
                text: 'Leave by 8:00 am at the latest if you’re coming from the south and want a morning tour.',
              },
              {
                text: 'Tell us about flights, reservations or other appointments in advance.',
              },
              {
                text: 'Allow some breathing room, because traffic can change your finishing time.',
              },
              { text: 'Let us know which stops matter most to you.' },
            ],
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Half Day Tour With Us',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Every guest has a different schedule, and your tour can reflect that. Send GoUbudTrip your pickup location, available hours and wish list, and we’ll be happy to talk through the options.',
          },
          {
            type: 'p',
            text: 'There’s no rush to decide. When you’re ready, [ask us about your half day trip](/half-day-bali-tour) and we’ll help you plan it.',
          },
        ],
      },
    ],
    contentId: [
      {
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Only have a few hours to spare? An Ubud half day tour can work well, even if you’ve just landed, have a flight to catch or are staying down in Kuta.',
          },
          {
            type: 'p',
            text: 'Based on our daily experience driving guests around Ubud, four to five hours is often enough for a taste of local life, culture and nature. The key is a plan that fits your schedule.',
          },
        ],
      },
      {
        heading: 'What Can You See on a Half Day Bali Tour?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'We keep the route simple and flexible. These are the stops we usually suggest:',
          },
          {
            type: 'ul',
            items: [
              {
                text: 'A traditional Balinese house, for a closer look at how local families live.',
              },
              {
                text: 'A temple (pura), an important part of daily life in Bali.',
              },
              {
                text: 'A kopi luwak tasting, if you’d like to try it.',
              },
              {
                text: 'A waterfall, for some fresh air and greenery.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Have something particular in mind? Tell us, and we can adjust the day around you. You can see how we arrange our [Ubud half day tour](/half-day-bali-tour) before you decide.',
          },
        ],
      },
      {
        heading: 'The Best Time for a Short Ubud Itinerary',
        paragraphs: [],
        blocks: [
          { type: 'h3', text: 'Morning departure (our recommendation)' },
          {
            type: 'p',
            text: 'We like to set off at 7:00 am, or 8:00 am at the latest. With this schedule, we usually head back at around 3:00 pm.',
          },
          { type: 'h3', text: 'Afternoon departure' },
          {
            type: 'p',
            text: 'Not a morning person, or busy until lunch? We can start at around 1:00 pm and finish at about 5:00 or 6:00 pm, depending on traffic.',
          },
        ],
      },
      {
        heading: 'Can You Join From Kuta or South Bali?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Yes, you can. If you’re staying in Kuta or elsewhere in the south, we recommend leaving at 7:00 or 8:00 am at the latest.',
          },
          {
            type: 'p',
            text: 'Traffic in Bali can be hard to predict. We stay flexible and don’t watch the clock too strictly when the roads slow us down.',
          },
        ],
      },
      {
        heading: 'Arriving at or Leaving From the Airport?',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'If you’ve just landed and have some time to fill, we can arrange your tour straight from the airport.',
          },
          {
            type: 'p',
            text: 'Flying out later? We can also finish your tour with an airport drop-off. Just share your flight time and plans, so our team can work out a schedule that fits.',
          },
        ],
      },
      {
        heading: 'Quick Tips Before You Book',
        paragraphs: [],
        blocks: [
          {
            type: 'ul',
            items: [
              { text: 'Choose a morning start if you can.' },
              {
                text: 'Leave by 8:00 am at the latest if you’re coming from the south and want a morning tour.',
              },
              {
                text: 'Tell us about flights, reservations or other appointments in advance.',
              },
              {
                text: 'Allow some breathing room, because traffic can change your finishing time.',
              },
              { text: 'Let us know which stops matter most to you.' },
            ],
          },
        ],
      },
      {
        heading: 'Plan Your Ubud Half Day Tour With Us',
        paragraphs: [],
        blocks: [
          {
            type: 'p',
            text: 'Every guest has a different schedule, and your tour can reflect that. Send GoUbudTrip your pickup location, available hours and wish list, and we’ll be happy to talk through the options.',
          },
          {
            type: 'p',
            text: 'There’s no rush to decide. When you’re ready, [ask us about your half day trip](/half-day-bali-tour) and we’ll help you plan it.',
          },
        ],
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  const normalized = slug.trim().toLowerCase();
  return BLOG_ARTICLES.find((article) => article.slug === normalized);
}
