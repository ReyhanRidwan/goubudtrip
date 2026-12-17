import React from 'react';
import { ShieldCheck, Compass, Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { BRAND, useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';
import SocialChannels from './SocialChannels';

interface AboutSectionProps {
  onBookNow?: () => void;
  onBrowseTours?: () => void;
}

export default function AboutSection({ onBookNow, onBrowseTours }: AboutSectionProps = {}) {
  const { lang } = useLanguage();

  const stats =
    lang === 'en'
      ? [
          { label: 'CERTIFIED PRO GUIDES', value: '100%' },
          { label: 'ANNUAL VIP GUESTS', value: '5,000+' },
          { label: 'GUEST SATISFACTION', value: '4.95/5' },
          { label: 'PRIVATE LUXURY FLEET', value: '25+' },
        ]
      : [
          { label: 'PRO GUIDE BERSERTIFIKAT', value: '100%' },
          { label: 'TAMU VIP TAHUNAN', value: '5,000+' },
          { label: 'KEPUASAN MAKSIMAL', value: '4.95/5' },
          { label: 'ARMADA LUXURY PRIBADI', value: '25+' },
        ];

  return (
    <div className="pt-28 pb-24 bg-[#FAF7F2] text-stone-900 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl space-y-4 mb-20 text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-700 font-bold bg-gold-500/10 px-4 py-2 border border-gold-500/25 rounded-full inline-block">
            {lang === 'en' ? 'Our Noble Story' : 'Kisah Kami'}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-stone-900 font-medium tracking-tight leading-tight">
            {lang === 'en'
              ? 'Pioneers of Bespoke Private Bali Travel'
              : 'Pelopor Layanan Tour Privat Luxury di Bali'}
          </h1>
          <p className="font-sans text-sm md:text-base text-stone-600 leading-relaxed font-normal">
            {lang === 'en'
              ? `Founded with a vision to redefine luxury exploration across Ubud and Bali, ${BRAND.name} curates deeply personal, safe, and effortless island journeys tailored to your highest expectations.`
              : `Didirikan dengan visi untuk mendefinisikan kembali kemewahan perjalanan di Ubud dan seluruh Bali, ${BRAND.name} menghadirkan pengalaman liburan privat yang eksklusif, aman, dan dirancang khusus untuk Anda.`}
          </p>
        </div>

        {/* Brand Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24" id="about-brand-grid">
          <div className="space-y-8 text-left">
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Our Mission: Crafting Unhurried Island Moments'
                : 'Misi Kami: Menghadirkan Momen Liburan Tanpa Batas'}
            </h2>
            
            <p className="text-stone-600 text-sm leading-relaxed">
              {lang === 'en'
                ? `At ${BRAND.name}, we believe every moment of your Bali escape is precious. We reject crowded group tours and rigid timetables. Every itinerary we design is 100% private, flexible, and hosted by fluent local professionals.`
                : `Di ${BRAND.name}, kami percaya bahwa setiap detik perjalanan Anda di Bali sangat berharga. Kami menolak paket wisata massal yang penuh sesak. Setiap itinerary kami bersifat 100% privat, fleksibel, dan didampingi pemandu lokal profesional.`}
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-500/10 border border-gold-500/25 text-gold-700 rounded-sm mt-1">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-stone-900 font-medium">
                    {lang === 'en' ? 'Safety & Comfort First' : 'Prioritas Keamanan & Kenyamanan'}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed mt-1">
                    {lang === 'en'
                      ? 'Every vehicle in our fleet undergoes rigorous routine inspections, while our adventure guides and marine instructors hold recognized safety certifications.'
                      : 'Semua armada kami melalui pemeriksaan keamanan berkala standar tinggi, dan pemandu petualangan kami memiliki lisensi keselamatan resmi.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-500/10 border border-gold-500/25 text-gold-700 rounded-sm mt-1">
                  <Compass size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-stone-900 font-medium">
                    {lang === 'en' ? 'Personalized Exploration' : 'Eksplorasi yang Dipersonalisasi'}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed mt-1">
                    {lang === 'en'
                      ? 'Your itinerary moves at your pace. Adjust pickup times, dining preferences, or scenic stops spontaneously throughout your day.'
                      : 'Rencana perjalanan bersifat santai dan fleksibel. Anda dapat meminta penyesuaian kuliner, waktu penjemputan, atau rute tambahan kapan saja.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-500/10 border border-gold-500/25 text-gold-700 rounded-sm mt-1">
                  <Heart size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-stone-900 font-medium">
                    {lang === 'en' ? 'Positive Local Impact' : 'Berdampak pada Komunitas Lokal'}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed mt-1">
                    {lang === 'en'
                      ? 'Every booking supports marine reef conservation in Nusa Penida and fair livelihoods for Balinese village guides across Ubud and Kintamani.'
                      : 'Sebagian hasil perjalanan Anda disalurkan untuk pelestarian terumbu karang di Nusa Penida serta kesejahteraan komunitas pemandu lokal di Ubud dan Kintamani.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="relative rounded-lg overflow-hidden border border-stone-200 h-[480px] group shadow-xl shadow-stone-900/10" id="about-visual-panel">
            <img
              src="/bali_jungle_bg_1783528784335.jpg"
              alt={`${BRAND.name} Hospitality`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-left space-y-2">
              <span className="font-mono text-[10px] text-gold-300 font-bold uppercase tracking-widest">
                {lang === 'en' ? 'Luxury Hospitality' : 'Hospitality Mewah'}
              </span>
              <h3 className="font-serif text-2xl text-white font-medium">
                {lang === 'en' ? 'Behind Every Effortless Day' : 'Di Balik Layar Kemewahan'}
              </h3>
              <p className="text-stone-200 text-xs leading-relaxed">
                {lang === 'en'
                  ? 'Our travel designers, VIP chauffeurs, photographers, and concierge hosts are available around the clock to welcome you to Bali.'
                  : 'Tim perancang perjalanan, supir VIP, fotografer profesional, dan pramutamu kami siap menyambut kedatangan Anda 24 jam sehari.'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-white border border-stone-200 p-8 rounded-lg text-center shadow-sm" id="about-stats-strip">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="font-mono text-2xl md:text-4xl text-gold-700 font-bold tracking-tight">
                {stat.value}
              </p>
              <p className="font-mono text-[9px] md:text-[11px] text-stone-500 tracking-wider uppercase font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* TripAdvisor & Official Social Channels */}
        <div
          id="about-social-channels"
          className="mt-16 pt-14 border-t border-stone-200 space-y-8 text-left"
        >
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-700 font-bold">
              {lang === 'en' ? 'Reviews & Community' : 'Ulasan & Komunitas'}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Trusted on TripAdvisor & Official Socials'
                : 'Dipercaya di TripAdvisor & Media Sosial Resmi'}
            </h2>
            <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
              {lang === 'en'
                ? 'Read real guest stories on TripAdvisor or follow our daily private Bali journeys on Instagram, TikTok, and Facebook.'
                : 'Baca ulasan tamu asli kami di TripAdvisor atau ikuti dokumentasi perjalanan harian Bali di Instagram, TikTok, dan Facebook.'}
            </p>
          </div>
          <SocialChannels variant="cards" />
        </div>

        {/* Bottom Booking & WhatsApp CTA */}
        <div
          id="about-cta-block"
          className="mt-16 bg-white border border-gold-500/35 rounded-xl p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left shadow-sm"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-700 font-bold block">
              {lang === 'en' ? 'Private Concierge & Booking' : 'Konsultasi & Pemesanan Privat'}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Ready to Plan Your Private Ubud Journey?'
                : 'Siap Merencanakan Perjalanan Privat Anda di Ubud?'}
            </h2>
            <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed">
              {lang === 'en'
                ? 'Book a curated private Bali day tour directly or chat with our local Balinese hosts on WhatsApp for instant availability and route recommendations.'
                : 'Pesan paket tur privat Bali pilihan Anda secara langsung atau chat host lokal kami melalui WhatsApp untuk cek jadwal dan rekomendasi rute terbaik.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-shrink-0">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                lang === 'en'
                  ? `Hello ${BRAND.name}, I would like to inquire about a private Bali Ubud tour.`
                  : `Halo ${BRAND.name}, saya ingin berkonsultasi mengenai paket tur privat Bali Ubud.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              id="about-btn-whatsapp"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-widest font-bold px-6 py-4 rounded-sm transition-all shadow-sm cursor-pointer active:scale-95"
            >
              <MessageCircle size={15} />
              <span>{lang === 'en' ? 'Chat on WhatsApp' : 'Chat WhatsApp'}</span>
            </a>

            {onBookNow ? (
              <button
                type="button"
                onClick={onBookNow}
                id="about-btn-book"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-sm transition-all shadow-sm cursor-pointer active:scale-95"
              >
                <span>{lang === 'en' ? 'Book Now' : 'Pesan Sekarang'}</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <a
                href={getPathForRoute('tours')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onBrowseTours) {
                    e.preventDefault();
                    onBrowseTours();
                  }
                }}
                id="about-btn-tours"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-sm transition-all shadow-sm cursor-pointer active:scale-95"
              >
                <span>{lang === 'en' ? 'Browse Tour Packages' : 'Lihat Paket Tour'}</span>
                <ArrowRight size={14} />
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
