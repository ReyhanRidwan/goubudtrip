import React from 'react';
import { SlidersHorizontal, ArrowRight, Car, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';

interface CustomTourTeaserProps {
  onCustomizeTour: () => void;
}

export default function CustomTourTeaser({ onCustomizeTour }: CustomTourTeaserProps) {
  const { lang } = useLanguage();

  return (
    <section
      id="customize-tour"
      className="py-20 bg-[#FAF7F2] border-b border-stone-200 relative overflow-hidden"
    >
      {/* Subtle Ambient Warm Glow */}
      <div className="absolute top-1/3 left-0 w-[360px] h-[360px] bg-gold-400/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-white border border-gold-500/35 rounded-xl p-8 md:p-12 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-gold-500/30 px-3.5 py-1.5 rounded-full">
              <SlidersHorizontal size={12} className="text-gold-600" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-700 font-bold">
                {lang === 'en' ? 'Tailor-Made Private Charter' : 'Rute Privat Sesuai Keinginan'}
              </span>
            </div>

            <h2 className="font-serif text-2xl md:text-4xl text-stone-900 font-medium leading-tight tracking-wide">
              {lang === 'en'
                ? 'Private Ubud Custom Day Trip for Families and Small Groups'
                : 'Paket Tur Privat Custom Ubud untuk Keluarga dan Rombongan Kecil'}
            </h2>

            <p className="font-sans text-sm md:text-base text-stone-600 leading-relaxed">
              {lang === 'en'
                ? 'Mix and match sacred temples, hidden waterfalls, emerald rice terraces, or adventure stops at your own pace with a private AC vehicle and local Balinese driver. Choose your preferred duration and vehicle size to view instant USD estimates tailored for families and small groups.'
                : 'Bebas kombinasikan pura suci, air terjun tersembunyi, terasering sawah hijau, maupun aktivitas petualangan di Ubud dengan ritme perjalanan santai bersama mobil AC privat dan driver lokal Bali. Pilih durasi perjalanan serta kapasitas kendaraan yang sesuai untuk melihat estimasi tarif USD secara langsung bagi keluarga dan rombongan kecil.'}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-mono text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-gold-600" />
                <span>{lang === 'en' ? 'Custom Stops & Route' : 'Rute & Destinasi Bebas'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-gold-600" />
                <span>{lang === 'en' ? 'Flexible Half & Full Day' : 'Durasi Half & Full Day'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Car size={13} className="text-gold-600" />
                <span>{lang === 'en' ? 'Instant USD Estimates' : 'Estimasi USD Langsung'}</span>
              </span>
            </div>
          </div>

          <div className="flex-shrink-0">
            <a
              href={getPathForRoute('custom-tour')}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onCustomizeTour();
                }
              }}
              id="btn-home-custom-tour-teaser"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-[0.18em] font-bold px-7 py-4 rounded-sm transition-all shadow-sm active:scale-95 text-center"
            >
              <span>
                {lang === 'en'
                  ? 'Plan Your Private Ubud Custom Day Trip'
                  : 'Rencanakan Paket Tur Privat Custom Ubud'}
              </span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
