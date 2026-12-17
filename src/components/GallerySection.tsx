import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { getGalleryPhotos } from '../data';
import { BRAND, useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';
import { optimizeCloudinaryUrl } from '../utils/image';

interface GallerySectionProps {
  onBookNow?: () => void;
  onBrowseTours?: () => void;
}

export default function GallerySection({ onBookNow, onBrowseTours }: GallerySectionProps = {}) {
  const { lang } = useLanguage();
  const photos = getGalleryPhotos(lang);
  const [filter, setFilter] = useState<'all' | 'volcano' | 'ocean' | 'jungle'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = photos.filter(
    (photo) => filter === 'all' || photo.category === filter
  );

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIdx = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxIndex(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
    setLightboxIndex(nextIdx);
  };

  const getCategoryLabel = (cat: 'all' | 'volcano' | 'ocean' | 'jungle') => {
    if (lang === 'en') {
      return cat === 'all' ? 'All Snapshots' : `${cat}s`;
    }
    if (cat === 'all') return 'Semua Foto';
    if (cat === 'volcano') return 'Gunung';
    if (cat === 'ocean') return 'Laut';
    return 'Hutan';
  };

  return (
    <section id="gallery" className="py-24 pt-28 bg-[#F3EDE2] border-t border-stone-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Gallery Headers */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="text-left space-y-4 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-700 font-semibold">
              {lang === 'en' ? 'Visual Narrative' : 'Narasi Visual'}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-stone-900 font-medium tracking-wide">
              {lang === 'en' ? 'Capturing Divine Moments' : 'Mengabadikan Momen Istimewa'}
            </h1>
            {lang === 'en' ? (
              <div className="space-y-3 font-sans text-sm md:text-[15px] text-stone-600 leading-relaxed font-normal">
                <p>
                  Explore real travel moments captured during our private Bali and Ubud day tours with local Balinese hosts. Every photograph in this gallery reflects unhurried journeys across the island’s diverse microclimates—from crisp pre-dawn hikes up Mount Batur in Kintamani and mist-covered volcanic valleys, to turquoise coral reefs in Blue Lagoon and Padangbai, and shaded rainforest trails around Ubud’s hidden waterfalls and terraced rice fields.
                </p>
                <p>
                  Unlike rushed group excursions, traveling with a dedicated private driver allows you to pause when morning light breaks over the caldera, linger beside quiet jungle cascades before crowds arrive, or adjust your pace around photography, family comfort, and cultural stops. Whether you are planning a sunrise volcano trek, an eastern Bali snorkeling escape, or an authentic Ubud heritage and waterfall route, browse by volcano, ocean, or jungle setting below and click any photograph to read the exact location and tour moment behind each frame.
                </p>
              </div>
            ) : (
              <div className="space-y-3 font-sans text-sm md:text-[15px] text-stone-600 leading-relaxed font-normal">
                <p>
                  Jelajahi momen perjalanan nyata yang terekam sepanjang tur privat kami di Bali dan Ubud bersama pemandu lokal berpengalaman. Setiap foto di galeri ini menggambarkan perjalanan santai melintasi beragam bentang alam pulau dewata—mulai dari pendakian fajar menuju puncak kaldera Gunung Batur di Kintamani, pesisir perairan jernih dan terumbu karang di Blue Lagoon Padangbai Bali Timur, hingga jalur hutan tropis yang teduh menuju air terjun tersembunyi serta lembah terasering hijau di sekitar Ubud.
                </p>
                <p>
                  Berbeda dengan rombongan besar yang serba terburu-buru, bepergian bersama driver privat memberi Anda kebebasan berhenti saat cahaya pagi menyinari punggungan gunung, menikmati suasana air terjun sebelum ramai pengunjung, atau menyesuaikan ritme perjalanan demi kenyamanan keluarga dan momen fotografi terbaik. Gunakan filter gunung, laut, atau hutan di bawah ini lalu klik setiap foto untuk melihat detail lokasi serta kisah momen tur di baliknya.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 md:gap-3 pb-px flex-shrink-0" id="gallery-filters">
            {(['all', 'volcano', 'ocean', 'jungle'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`py-2 px-5 text-[10px] uppercase tracking-[0.2em] font-semibold transition-all border cursor-pointer rounded-sm ${
                  filter === cat
                    ? 'bg-gold-600 border-gold-600 text-white font-bold shadow-sm'
                    : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900 hover:border-gold-500/40'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Photogrid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          {filteredPhotos.map((photo, index) => (
            <article
              key={index}
              onClick={() => setLightboxIndex(index)}
              className="group bg-white border border-stone-200 rounded-sm overflow-hidden cursor-pointer shadow-md hover:shadow-xl hover:shadow-stone-900/15 hover:border-gold-500/40 transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-stone-200 overflow-hidden">
                <img
                  src={optimizeCloudinaryUrl(photo.url, 640)}
                  alt={`${photo.title} — ${photo.location}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                <div className="absolute top-3 left-3">
                  <span className="inline-block bg-stone-950/75 backdrop-blur-sm text-gold-300 font-mono text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-sm border border-white/15">
                    {photo.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 flex items-center space-x-1.5 bg-stone-950/75 backdrop-blur-sm px-2.5 py-1 rounded-sm text-[10px] uppercase font-mono tracking-widest text-gold-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Eye size={12} className="text-gold-300" />
                  <span>{lang === 'en' ? 'Enlarge' : 'Perbesar'}</span>
                </div>
              </div>

              <div className="p-5 text-left space-y-1.5 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gold-700 font-semibold">
                    <MapPin size={11} className="flex-shrink-0" />
                    <span>{photo.location}</span>
                  </p>
                  <h2 className="font-serif text-lg text-stone-900 font-medium tracking-wide leading-snug group-hover:text-gold-700 transition-colors">
                    {photo.title}
                  </h2>
                  <p className="font-sans text-xs text-stone-600 leading-relaxed">
                    {photo.moment}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="py-16 text-center text-stone-500 font-mono text-sm space-y-2">
            <ImageIcon size={32} className="mx-auto text-stone-400" />
            <p>{lang === 'en' ? 'No photos matched this category yet.' : 'Belum ada foto di kategori ini.'}</p>
          </div>
        )}

        {/* Lightbox overlay */}
        {lightboxIndex !== null && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12 animate-fade-in select-none"
            id="gallery-lightbox"
          >
            <button
              type="button"
              aria-label={lang === 'en' ? 'Close gallery' : 'Tutup galeri'}
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-stone-300 hover:text-gold-300 transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center p-2 z-50 cursor-pointer"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-stone-900/80 border border-white/20 hover:border-gold-400 text-white min-w-[48px] min-h-[48px] flex items-center justify-center p-3 rounded-full transition-colors z-50 cursor-pointer"
              aria-label="Previous photograph"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center">
              <img
                src={optimizeCloudinaryUrl(filteredPhotos[lightboxIndex].url, 1280)}
                alt={`${filteredPhotos[lightboxIndex].title} — ${filteredPhotos[lightboxIndex].location}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
                className="object-contain max-h-[70vh] w-auto border border-white/15 shadow-2xl"
              />
              <div className="mt-4 text-center max-w-xl space-y-1" onClick={(e) => e.stopPropagation()}>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-gold-300 font-bold">
                  <MapPin size={11} />
                  <span>{filteredPhotos[lightboxIndex].location}</span>
                </span>
                <h3 className="font-serif text-lg text-white font-medium tracking-wide">
                  {filteredPhotos[lightboxIndex].title}
                </h3>
                <p className="font-sans text-xs text-stone-300 leading-relaxed">
                  {filteredPhotos[lightboxIndex].moment}
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-stone-900/80 border border-white/20 hover:border-gold-400 text-white min-w-[48px] min-h-[48px] flex items-center justify-center p-3 rounded-full transition-colors z-50 cursor-pointer"
              aria-label="Next photograph"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Bottom Booking & WhatsApp CTA */}
        <div
          id="gallery-cta-block"
          className="mt-16 bg-white border border-gold-500/35 rounded-xl p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left shadow-sm"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-700 font-bold block">
              {lang === 'en' ? 'Turn Moments Into Memories' : 'Wujudkan Liburan Impian Anda'}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Want to Visit These Spots on a Private Bali Tour?'
                : 'Ingin Mengunjungi Destinasi Ini dalam Tur Privat?'}
            </h2>
            <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed">
              {lang === 'en'
                ? 'Reserve your private car and local Balinese host today, or message us on WhatsApp to build a route around your favorite photography locations.'
                : 'Pesan mobil privat dan pemandu lokal Bali Anda hari ini, atau hubungi kami di WhatsApp untuk menyusun rute sesuai spot foto favorit Anda.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-shrink-0">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                lang === 'en'
                  ? `Hello ${BRAND.name}, I saw your gallery and would like to book a private Bali tour.`
                  : `Halo ${BRAND.name}, saya melihat galeri foto dan ingin memesan paket tur privat Bali.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              id="gallery-btn-whatsapp"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-widest font-bold px-6 py-4 rounded-sm transition-all shadow-sm cursor-pointer active:scale-95"
            >
              <MessageCircle size={15} />
              <span>{lang === 'en' ? 'Chat on WhatsApp' : 'Chat WhatsApp'}</span>
            </a>

            {onBookNow ? (
              <button
                type="button"
                onClick={onBookNow}
                id="gallery-btn-book"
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
                id="gallery-btn-tours"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-sm transition-all shadow-sm cursor-pointer active:scale-95"
              >
                <span>{lang === 'en' ? 'Browse Tour Packages' : 'Lihat Paket Tour'}</span>
                <ArrowRight size={14} />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
