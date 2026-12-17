import React from 'react';
import { ShieldCheck, Sparkles, ChefHat, Camera, CalendarDays, Award } from 'lucide-react';
import { BRAND, useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';

interface WhyUsSectionProps {
  onNavigateToContact?: () => void;
}

export default function WhyUsSection({ onNavigateToContact }: WhyUsSectionProps) {
  const { lang } = useLanguage();

  const points =
    lang === 'en'
      ? [
          {
            icon: <Award className="w-6 h-6 text-gold-600" />,
            title: '100% Private VIP Service',
            desc: 'Never shared with strangers. Every vehicle, boat, guide, and schedule is reserved exclusively for your private group.',
          },
          {
            icon: <CalendarDays className="w-6 h-6 text-gold-600" />,
            title: 'Flexible Schedule Guarantee',
            desc: 'Reschedule your tour date free of charge in the event of severe weather, flight delays, or sudden itinerary changes.',
          },
          {
            icon: <ChefHat className="w-6 h-6 text-gold-600" />,
            title: 'Curated 5-Star Culinary Stops',
            desc: 'From grilled Jimbaran lobster by candlelight to organic Ubud terrace dining—vegan, halal, and allergy-friendly menus always available.',
          },
          {
            icon: <Camera className="w-6 h-6 text-gold-600" />,
            title: 'Pro Photography & 4K Drone Options',
            desc: 'Elevate your memories with optional private DSLR travel photographers and cinematic 4K aerial drone coverage.',
          },
          {
            icon: <ShieldCheck className="w-6 h-6 text-gold-600" />,
            title: 'International Safety Standards',
            desc: 'All vehicles, speedboats, yachts, and adventure gear are thoroughly inspected and backed by comprehensive coverage.',
          },
          {
            icon: <Sparkles className="w-6 h-6 text-gold-600" />,
            title: 'Licensed Local Experts',
            desc: 'More than drivers—our hosts are certified storytellers, cultural insiders, and fluent English-speaking Bali specialists.',
          },
        ]
      : [
          {
            icon: <Award className="w-6 h-6 text-gold-600" />,
            title: '100% Layanan Privat VIP',
            desc: 'Tidak ada rombongan lain. Seluruh kendaraan, pemandu, dan akomodasi selama perjalanan adalah hak eksklusif Anda demi privasi mutlak.',
          },
          {
            icon: <CalendarDays className="w-6 h-6 text-gold-600" />,
            title: 'Garansi Fleksibilitas Jadwal',
            desc: 'Ubah tanggal perjalanan atau jadwal tur Anda secara gratis jika terjadi cuaca buruk, kendala penerbangan, atau perubahan rencana mendadak.',
          },
          {
            icon: <ChefHat className="w-6 h-6 text-gold-600" />,
            title: 'Kurasi Kuliner Kelas Bintang 5',
            desc: 'Mulai dari lobster panggang segar di tepi pantai Jimbaran hingga restoran organik di Ubud. Pilihan vegan, halal, dan bebas alergi selalu tersedia.',
          },
          {
            icon: <Camera className="w-6 h-6 text-gold-600" />,
            title: 'Dokumentasi Profesional Eksklusif',
            desc: 'Opsi add-on fotografer handal dengan kamera DSLR profesional dan drone 4K siap mengabadikan petualangan emas Anda.',
          },
          {
            icon: <ShieldCheck className="w-6 h-6 text-gold-600" />,
            title: 'Keamanan Standar Internasional',
            desc: 'Semua armada mobil, speed boat, yacht, dan perlengkapan aktivitas tersertifikasi kelayakan serta dilengkapi asuransi perjalanan penuh.',
          },
          {
            icon: <Sparkles className="w-6 h-6 text-gold-600" />,
            title: 'Pemandu Lokal Berlisensi Resmi',
            desc: 'Pemandu kami bukan sekadar supir biasa—mereka adalah ahli sejarah lokal dan pengamat budaya Bali yang fasih berbahasa Inggris.',
          },
        ];

  return (
    <div className="pt-28 pb-24 bg-[#F3EDE2] text-stone-900 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title */}
        <div className="max-w-3xl space-y-4 mb-20 text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-700 font-bold bg-gold-500/10 px-4 py-2 border border-gold-500/25 rounded-full inline-block">
            {lang === 'en' ? 'Elite Advantages' : 'Keunggulan Utama'}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-stone-900 font-medium tracking-tight leading-tight">
            {lang === 'en' ? 'A Higher Standard of Bali Travel' : 'Standar Pelayanan yang Berbeda'}
          </h1>
          <p className="font-sans text-sm md:text-base text-stone-600 leading-relaxed font-normal">
            {lang === 'en'
              ? `Why choose ${BRAND.name}? We do not merely arrange tours—we craft timeless, stress-free private island journeys tailored around you.`
              : `Mengapa memilih ${BRAND.name}? Kami tidak sekadar merancang tur, melainkan menciptakan karya seni petualangan pribadi yang tak lekang oleh waktu.`}
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="whyus-cards-grid">
          {points.map((point, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg border border-stone-200 hover:border-gold-500/40 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-stone-900/10 group flex flex-col justify-between"
            >
              <div className="space-y-4 text-left">
                <div className="p-3 bg-gold-500/10 border border-gold-500/25 rounded-sm w-fit transition-transform duration-500 group-hover:scale-105">
                  {point.icon}
                </div>
                <h2 className="font-serif text-xl text-stone-900 font-medium tracking-wide">
                  {point.title}
                </h2>
                <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-sans">
                  {point.desc}
                </p>
              </div>

              <div className="w-full h-[1px] bg-stone-200 mt-6 group-hover:bg-gold-500/40 transition-colors" />
            </div>
          ))}
        </div>

        {/* Transparent Standards & Island-Wide Coverage */}
        <div
          id="whyus-standards-section"
          className="mt-16 bg-white border border-stone-200 rounded-xl p-8 lg:p-10 space-y-6 text-left shadow-sm"
        >
          <div className="max-w-3xl space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-700 font-bold block">
              {lang === 'en' ? 'Transparent Service Standards' : 'Standar Layanan Transparan'}
            </span>
            <h2 className="font-serif text-2xl lg:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'What Makes Every GoUbudTrip Day Tour Stress-Free'
                : 'Komitmen Kami di Setiap Perjalanan Wisata Bali'}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-sans leading-relaxed">
              {lang === 'en'
                ? `Travelers book with ${BRAND.name} because every detail is handled locally from our Ubud base—with clear pricing, dependable vehicles, and honest Balinese hospitality from hotel pickup to drop-off.`
                : `Para tamu memilih ${BRAND.name} karena seluruh perjalanan dikelola langsung oleh tim lokal kami di Ubud—dengan harga transparan, armada nyaman, dan keramahan khas Bali dari penjemputan hingga kembali ke hotel.`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-stone-200">
            <div className="space-y-1.5">
              <h3 className="font-serif text-lg text-stone-900 font-medium">
                {lang === 'en' ? 'No Hidden Fees or Forced Stops' : 'Tanpa Biaya Tersembunyi'}
              </h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                {lang === 'en'
                  ? 'Fuel, parking fees, and your private English-speaking driver are always included in the quoted rate. We never pressure guests into unrequested shopping detours.'
                  : 'Biaya BBM, parkir destinasi, serta jasa supir pribadi berbahasa Inggris sudah termasuk sesuai kesepakatan. Kami tidak pernah memaksa tamu singgah ke toko suvenir di luar rencana.'}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif text-lg text-stone-900 font-medium">
                {lang === 'en' ? 'Door-to-Door Bali Hotel Pickup' : 'Penjemputan Langsung di Hotel'}
              </h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                {lang === 'en'
                  ? 'Enjoy punctual morning pickup from villas and resorts in Ubud, Seminyak, Canggu, Kuta, Sanur, and Nusa Dua in clean, air-conditioned private vehicles.'
                  : 'Nikmati penjemputan tepat waktu langsung dari lobi hotel atau vila Anda di area Ubud, Seminyak, Canggu, Kuta, Sanur, maupun Nusa Dua dengan mobil ber-AC yang bersih.'}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif text-lg text-stone-900 font-medium">
                {lang === 'en' ? 'Free Cancellation Up to 48 Hours' : 'Pembatalan Gratis hingga 48 Jam'}
              </h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                {lang === 'en'
                  ? 'Plans change easily when traveling. Confirm your tour via WhatsApp with zero upfront stress and enjoy free rescheduling or full refund notice 48 hours prior.'
                  : 'Rencana liburan bisa berubah sewaktu-waktu. Konfirmasikan jadwal Anda lewat WhatsApp tanpa ribet dengan jaminan ubah jadwal atau pembatalan gratis maksimal 48 jam sebelum tur.'}
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlight Block */}
        <div className="mt-12 bg-white border border-stone-200 rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm" id="whyus-highlight-block">
          <div className="lg:col-span-8 text-left space-y-4">
            <h2 className="font-serif text-2xl lg:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Need a Custom Multi-Day Bali Itinerary?'
                : 'Butuh Rencana Perjalanan Custom di Luar Paket?'}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm font-sans leading-relaxed">
              {lang === 'en'
                ? 'Our VIP travel designers can build a bespoke multi-day program tailored to your passions, honeymoon celebration, or family retreat across Bali.'
                : 'Tim perancang perjalanan VIP kami siap menyusun program liburan eksklusif multi-hari yang disesuaikan dengan hobi, minat, atau perayaan romantis Anda di Bali.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <a
              href={getPathForRoute('contact')}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onNavigateToContact) {
                  e.preventDefault();
                  onNavigateToContact();
                }
              }}
              className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center text-center bg-gold-600 hover:bg-gold-700 text-white text-xs uppercase tracking-widest font-mono font-bold px-8 py-4 rounded-sm transition-all shadow-md cursor-pointer active:scale-95"
              id="whyus-btn-custom-consult"
            >
              {lang === 'en' ? 'Free Private Consultation' : 'Konsultasi Privat Gratis'}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
