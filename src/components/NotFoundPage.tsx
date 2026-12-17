import React from 'react';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';

interface NotFoundPageProps {
  onBackHome: () => void;
  onBrowseTours: () => void;
}

export default function NotFoundPage({ onBackHome, onBrowseTours }: NotFoundPageProps) {
  const { lang } = useLanguage();

  return (
    <section
      id="not-found-page"
      className="pt-32 pb-24 px-6 md:px-12 bg-[#FAF7F2] text-stone-900 min-h-[75vh] flex items-center justify-center"
    >
      <div className="max-w-xl w-full bg-white border border-stone-200 rounded-xl p-8 md:p-12 text-center shadow-sm space-y-6">
        <div className="w-14 h-14 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-700">
          <Compass size={26} />
        </div>

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-700 font-bold">
            404 — {lang === 'en' ? 'Page Not Found' : 'Halaman Tidak Ditemukan'}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-stone-900 font-medium tracking-wide leading-tight">
            {lang === 'en'
              ? 'Oops, This Trail Does Not Exist'
              : 'Maaf, Halaman yang Anda Cari Tidak Tersedia'}
          </h1>
          <p className="font-sans text-sm text-stone-600 leading-relaxed">
            {lang === 'en'
              ? 'The link may have moved or been mistyped. Return to our homepage or browse all private Bali & Ubud tour packages.'
              : 'Tautan mungkin sudah berpindah atau salah ketik. Silakan kembali ke beranda atau jelajahi semua paket tour privat Bali & Ubud kami.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
          <a
            href={getPathForRoute('home')}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onBackHome();
              }
            }}
            id="btn-404-home"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-[0.18em] font-bold px-6 py-3.5 rounded-sm transition-colors shadow-sm cursor-pointer"
          >
            <Home size={15} />
            <span>{lang === 'en' ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          </a>

          <a
            href={getPathForRoute('tours')}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onBrowseTours();
              }
            }}
            id="btn-404-tours"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-[0.18em] font-bold px-6 py-3.5 rounded-sm transition-colors shadow-sm cursor-pointer"
          >
            <span>{lang === 'en' ? 'Browse Tour Packages' : 'Lihat Paket Tour'}</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
