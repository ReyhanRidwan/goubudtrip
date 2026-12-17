import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, ExternalLink, HeartHandshake, Landmark } from 'lucide-react';
import { BRAND, useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';
import { getCloudinarySrcSet, getImageAltText, optimizeCloudinaryUrl } from '../utils/image';

interface CuratedPhotoItem {
  id: string;
  experienceId: string;
  tag: string;
  tagId: string;
  title: string;
  titleId: string;
  subtitle: string;
  subtitleId: string;
  image: string;
  cols: string;
  rows: string;
  heightClass: string;
}

interface DestinationGridProps {
  onLearnMoreAbout?: () => void;
  onViewDetails?: (experienceId: string) => void;
}

export default function DestinationGrid({ onLearnMoreAbout, onViewDetails }: DestinationGridProps) {
  const { lang } = useLanguage();

  const curatedDestinations: CuratedPhotoItem[] = [
    {
      id: 'bali-swing-spa',
      experienceId: 'bali-swing-spa-transport',
      tag: 'Ubud Swing & Spa',
      tagId: 'Ayunan & Spa Ubud',
      title: 'Ubud Jungle Swing & Balinese Spa',
      titleId: 'Ubud Jungle Swing & Spa Bali',
      subtitle: 'Ubud Day Tour • Private driver, local host & AC car included',
      subtitleId: 'Ubud Day Tour • Termasuk driver privat, host lokal & mobil AC',
      image:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164224/ubud-jungle-swing.png',
      cols: 'lg:col-span-2',
      rows: 'lg:row-span-2',
      heightClass: 'h-[360px] lg:h-[520px]',
    },
    {
      id: 'ubud-iconic-tirta-empul',
      experienceId: 'ubud-iconic-tirta-empul-swing',
      tag: 'Purification & Swing',
      tagId: 'Melukat & Ayunan',
      title: 'Ubud Palace, Tirta Empul & Jungle Swing',
      titleId: 'Puri Ubud, Tirta Empul & Jungle Swing',
      subtitle: 'Ubud Day Tour • Guided by a local Balinese host & private driver',
      subtitleId: 'Ubud Day Tour • Tur privat Ubud bersama host lokal & driver',
      image:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795164676/tegalalang-rice-terrace-green-valley-ubud-bali.png',
      cols: 'lg:col-span-1',
      rows: 'lg:row-span-1',
      heightClass: 'h-[248px]',
    },
    {
      id: 'ubud-ultimate-cascades',
      experienceId: 'ubud-ultimate-culture-crafts-cascades',
      tag: 'Culture, Crafts & Cascades',
      tagId: 'Budaya, Kerajinan & Air Terjun',
      title: 'Ubud Waterfall, Culture & Crafts Tour',
      titleId: 'Wisata Air Terjun, Budaya & Kerajinan Ubud',
      subtitle: 'Ubud Day Tour • Full-day private trip with a local host',
      subtitleId: 'Ubud Day Tour • Perjalanan seharian privat bersama host lokal',
      image:
        'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795173147/tegalalang-rice-terraces-ubud-bali.png',
      cols: 'lg:col-span-1',
      rows: 'lg:row-span-1',
      heightClass: 'h-[248px]',
    },
  ];

  const pillars = [
    {
      icon: Landmark,
      title: lang === 'en' ? '100% Local Balinese Hosts' : '100% Host Asli Bali',
      desc:
        lang === 'en'
          ? 'Born and raised in Ubud, sharing deep cultural knowledge'
          : 'Lahir dan besar di Ubud dengan pemahaman budaya yang mendalam',
    },
    {
      icon: Compass,
      title: lang === 'en' ? 'Tailored Private Itineraries' : 'Itinerary Privat Sesuai Keinginan',
      desc:
        lang === 'en'
          ? 'Custom-crafted journeys built around your travel list'
          : 'Rute perjalanan fleksibel yang disesuaikan dengan daftar wisata Anda',
    },
    {
      icon: HeartHandshake,
      title: lang === 'en' ? 'Warm & Sincere Hospitality' : 'Pelayanan Hangat & Tulus',
      desc:
        lang === 'en'
          ? 'Authentic care and joyful companionship throughout Bali'
          : 'Keramahan penuh senyum dan pendampingan tulus di seluruh Bali',
    },
  ];

  return (
    <section
      id="exclusive-destinations"
      className="py-20 px-4 md:px-8 bg-[#F3EDE2] border-t border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Main Headline */}
        <div className="mb-10 pb-8 border-b border-stone-300/60">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold-600" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-700 font-bold">
              {lang === 'en'
                ? 'Welcome to Wonderful Bali Island, Indonesia'
                : 'Selamat Datang di Pulau Bali, Indonesia'}
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-stone-900 font-medium tracking-wide">
            {lang === 'en'
              ? 'Let’s Explore the Beauty of Bali With Us!'
              : 'Mari Jelajahi Keindahan Bali Bersama Kami!'}
          </h2>
        </div>

        {/* Two-Column Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
          {/* Left Column: Story & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="block font-mono text-xs uppercase tracking-[0.22em] text-gold-700 font-semibold">
              {lang === 'en' ? 'Authentic Balinese Hospitality' : 'Keramahan Autentik Bali'}
            </span>

            <h3 className="font-serif text-3xl md:text-4xl text-stone-900 font-medium leading-tight">
              {lang === 'en'
                ? 'Experience Bali Through the Eyes of a Local'
                : 'Nikmati Keindahan Bali dari Sudut Pandang Warga Lokal'}
            </h3>

            <p className="text-stone-600 text-sm md:text-base font-sans leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'Welcome to wonderful Bali. Go Ubud Trip is a local tour company based in Ubud village, offering private driver and guide services tailored to your travel desires. Discover authentic Balinese culture, hidden gems, and natural beauty with friendly, experienced local hosts dedicated to your happiness and memorable experiences.'
                : 'Selamat datang di Pulau Bali yang menakjubkan. Go Ubud Trip adalah perusahaan tur lokal yang berbasis di Desa Ubud, menawarkan layanan driver privat dan pemandu wisata sesuai keinginan liburan Anda. Temukan budaya autentik Bali, permata tersembunyi, dan keindahan alam bersama host lokal yang ramah serta tulus mengutamakan kebahagiaan perjalanan Anda.'}
            </p>

            <div className="pt-2">
              <a
                href={getPathForRoute('about')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onLearnMoreAbout) {
                    e.preventDefault();
                    onLearnMoreAbout();
                  }
                }}
                className="min-h-[48px] inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-gold-600/60 bg-transparent hover:bg-gold-600 text-stone-800 hover:text-white font-sans text-sm font-medium transition-all duration-300 cursor-pointer group"
              >
                <span>{lang === 'en' ? 'Learn More About Us' : 'Pelajari Tentang Kami'}</span>
                <ArrowRight
                  size={15}
                  className="text-gold-700 group-hover:text-white group-hover:translate-x-1 transition-all"
                />
              </a>
            </div>

            <div className="pt-1">
              <a
                href={BRAND.socials.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'en'
                    ? 'Read our verified reviews on TripAdvisor'
                    : 'Baca ulasan terverifikasi kami di TripAdvisor'
                }
                className="inline-flex items-center gap-3.5 p-2.5 pr-4 rounded-xl bg-white border border-stone-200 hover:border-emerald-500 shadow-xs hover:shadow-md transition-all duration-300 group"
              >
                <img
                  src={optimizeCloudinaryUrl(
                    'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795319999/cb17c282-88a1-4826-b332-ba39c86b1a92.png',
                    200,
                    'auto:eco'
                  )}
                  srcSet={getCloudinarySrcSet(
                    'https://res.cloudinary.com/di6ziqvtp/image/upload/v1795319999/cb17c282-88a1-4826-b332-ba39c86b1a92.png',
                    [160, 200, 240],
                    'auto:eco'
                  )}
                  sizes="150px"
                  alt="TripAdvisor - Go Ubud Trip"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto max-w-[220px] object-contain rounded-lg"
                />
                <div className="text-left border-l border-stone-200 pl-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-700 font-bold">
                    TripAdvisor
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-stone-800 group-hover:text-emerald-700 transition-colors mt-0.5">
                    <span>{lang === 'en' ? 'Read Traveler Reviews' : 'Lihat Ulasan Tamu'}</span>
                    <ExternalLink
                      size={12}
                      className="text-stone-400 group-hover:text-emerald-700 transition-colors"
                    />
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3 Hospitality Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 divide-y divide-stone-300/70"
          >
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-4 ${
                    idx === 0 ? 'pb-5' : idx === pillars.length - 1 ? 'pt-5' : 'py-5'
                  }`}
                >
                  <div className="w-11 h-11 rounded-full bg-gold-500/10 border border-gold-600/25 flex items-center justify-center shrink-0 text-gold-700 mt-0.5">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-base font-semibold text-stone-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Static Image-Focused Bento Grid (3 Internal-Linked Items) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          id="bento-grid-destinations"
        >
          {curatedDestinations.map((dest, idx) => (
            <motion.a
              key={dest.id}
              href={getPathForRoute('tour-detail', dest.experienceId)}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onViewDetails) {
                  e.preventDefault();
                  onViewDetails(dest.experienceId);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
              className={`${dest.cols} ${dest.rows} ${dest.heightClass} group relative block rounded-xl overflow-hidden shadow-lg shadow-stone-900/10 border border-stone-200 hover:border-gold-500/60 transition-all cursor-pointer`}
            >
              <img
                src={optimizeCloudinaryUrl(dest.image, dest.cols.includes('2') ? 800 : 540, 'auto:eco')}
                srcSet={getCloudinarySrcSet(dest.image, [480, 768, 1024], 'auto:eco')}
                sizes={dest.cols.includes('2') ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 33vw'}
                alt={getImageAltText(dest.image, lang === 'en' ? dest.title : dest.titleId, lang)}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950/90 via-stone-950/45 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-left">
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
                  {lang === 'en' ? dest.tag : dest.tagId}
                </span>
                <p className="font-serif text-sm md:text-base text-white group-hover:text-gold-200 transition-colors font-medium leading-snug mt-0.5 line-clamp-1">
                  {lang === 'en' ? dest.title : dest.titleId}
                </p>
                <p className="font-sans text-[11px] text-stone-200/95 leading-snug mt-0.5 line-clamp-1">
                  {lang === 'en' ? dest.subtitle : dest.subtitleId}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
