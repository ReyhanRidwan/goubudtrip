import React, { useState, useEffect } from 'react';
import { Mail, Compass, Globe, Send, Sun, CloudRain, Check, MapPin, Phone } from 'lucide-react';
import { BRAND, useLanguage } from '../i18n';
import { AppPage, getPathForRoute } from '../routes';
import { getExperiences } from '../data';
import SocialChannels from './SocialChannels';
import { optimizeCloudinaryUrl } from '../utils/image';

interface FooterProps {
  onNavigate?: (page: AppPage) => void;
  onSelectExperience?: (experienceId: string) => void;
}

export default function Footer({ onNavigate, onSelectExperience }: FooterProps) {
  const { lang } = useLanguage();
  const experiences = getExperiences(lang);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [success, setSuccess] = useState(false);
  const [baliTime, setBaliTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Makassar',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setBaliTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setEmailError(
        lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Mohon masukkan alamat email yang valid.'
      );
      return;
    }
    setEmailError('');
    setSuccess(true);
    setTimeout(() => {
      setEmail('');
      setSuccess(false);
    }, 3000);
  };

  return (
    <footer id="about" className="bg-[#F3EDE2] border-t border-stone-200 pt-20 pb-10 text-left relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-400/[0.08] rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-300/70">
        
        {/* Brand Description Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-sm overflow-hidden bg-white border border-gold-500/30 flex items-center justify-center p-1 shadow-sm flex-shrink-0">
              <img
                src={optimizeCloudinaryUrl(BRAND.logoUrl, 128)}
                alt={`${BRAND.name} Private Bali Ubud Tours Logo`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-wider text-stone-900 font-semibold">
                {BRAND.name}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-gold-700 -mt-0.5 font-semibold">
                {BRAND.tagline[lang]}
              </span>
            </div>
          </div>

          <p className="font-sans text-xs md:text-sm text-stone-700 leading-relaxed font-normal">
            {lang === 'en'
              ? `${BRAND.name} is Bali Ubud’s dedicated private tour operator and local hospitality specialist. We craft authentic Ubud cultural journeys, waterfall explorations, jungle swings, ATV & rafting adventures, and tailor-made Ubud itineraries.`
              : `${BRAND.name} adalah operator tur privat dan spesialis wisata terpercaya di Bali Ubud. Kami menghadirkan perjalanan budaya Ubud, eksplorasi air terjun, jungle swing, petualangan ATV & rafting, serta paket tour Ubud custom eksklusif.`}
          </p>

          <div className="flex items-center space-x-3 text-emerald-800 font-mono text-[9px] uppercase tracking-widest font-semibold">
            <Compass size={12} />
            <span>
              {lang === 'en'
                ? 'Registered Sustainable Luxury Tourism'
                : 'Pariwisata Mewah Berkelanjutan Resmi'}
            </span>
          </div>

          <SocialChannels variant="compact" />
        </div>

        {/* Contact Coordinates Column */}
        <div className="lg:col-span-3 space-y-4">
          <h2 className="font-serif text-base text-stone-900 tracking-wide font-semibold">
            {lang === 'en' ? 'Head Office & Desk' : 'Kantor Pusat & Kontak'}
          </h2>
          <ul className="space-y-1.5 md:space-y-3 text-xs md:text-sm text-stone-700 font-normal">
            <li className="flex items-start space-x-2.5">
              <MapPin size={14} className="text-gold-700 mt-3.5 md:mt-0.5 flex-shrink-0" />
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors"
                title={lang === 'en' ? 'Open on Google Maps' : 'Buka di Google Maps'}
              >
                {BRAND.address}
              </a>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone size={14} className="text-gold-700 flex-shrink-0" />
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors font-medium"
              >
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail size={14} className="text-gold-700 flex-shrink-0" />
              <a
                href={`mailto:${BRAND.email}`}
                className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors font-medium"
              >
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Real-time Bali Weather Microclimate Widget */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-serif text-base text-stone-900 tracking-wide font-semibold">
            {lang === 'en' ? 'Bali Microclimates' : 'Cuaca Mikro Bali'}
          </h2>
          <div className="space-y-3 bg-white border border-stone-200 p-4 rounded-sm text-xs font-sans shadow-xs">
            <div className="flex justify-between items-center text-stone-600">
              <span>{lang === 'en' ? 'Local Time (WITA)' : 'Waktu Lokal (WITA)'}</span>
              <span className="font-mono text-gold-700 font-semibold">{baliTime || '12:00 PM'}</span>
            </div>
            
            <div className="space-y-2 pt-2 border-t border-stone-200">
              <div className="flex justify-between items-center">
                <span className="text-stone-700">
                  {lang === 'en' ? 'Nusa Dua (Coast)' : 'Nusa Dua (Pesisir)'}
                </span>
                <span className="flex items-center space-x-1 text-amber-700 font-mono font-medium">
                  <Sun size={12} />
                  <span>30°C</span>
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-700">
                  {lang === 'en' ? 'Kintamani (Highland)' : 'Kintamani (Kaldera)'}
                </span>
                <span className="flex items-center space-x-1 text-gold-700 font-mono font-medium">
                  <Sun size={12} className="opacity-70" />
                  <span>22°C</span>
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-700">
                  {lang === 'en' ? 'Ubud (Rainforest)' : 'Ubud (Hutan Tropis)'}
                </span>
                <span className="flex items-center space-x-1 text-sky-700 font-mono font-medium">
                  <CloudRain size={12} />
                  <span>26°C</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Private Newsletter Column */}
        <div className="lg:col-span-3 space-y-4">
          <h2 className="font-serif text-base text-stone-900 tracking-wide font-semibold">
            {lang === 'en' ? 'The Private Ledger' : 'Buletin Eksklusif'}
          </h2>
          <p className="font-sans text-xs text-stone-600 leading-relaxed">
            {lang === 'en'
              ? 'Subscribe to receive curated seasonal Bali Ubud itineraries, hidden waterfall guides, and exclusive private tour privileges.'
              : 'Berlangganan untuk menerima rekomendasi rute wisata Bali Ubud, panduan air terjun tersembunyi, serta penawaran tur privat eksklusif.'}
          </p>

          {success ? (
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-800 bg-emerald-50 p-3 rounded-sm border border-emerald-200">
              <Check size={14} className="stroke-[3]" />
              <span>{lang === 'en' ? 'Added to Elite Ledger.' : 'Terdaftar di Buletin Eksklusif.'}</span>
            </div>
          ) : (
            <div className="space-y-2">
              <form onSubmit={handleSubscribe} className="flex items-center border border-stone-300 bg-white rounded-sm overflow-hidden focus-within:border-gold-600 transition-colors shadow-xs">
                <label htmlFor="newsletter-email-input" className="sr-only">
                  {lang === 'en' ? 'Email address for newsletter' : 'Alamat email untuk buletin'}
                </label>
                <input
                  type="email"
                  required
                  placeholder={lang === 'en' ? 'your.name@domain.com' : 'email.anda@domain.com'}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  id="newsletter-email-input"
                  className="flex-grow min-w-0 min-h-[48px] bg-transparent px-3 py-3 text-xs text-stone-900 placeholder-stone-400 focus:outline-none font-sans"
                />
                <button
                  type="submit"
                  className="bg-gold-600 hover:bg-gold-700 text-white min-w-[48px] min-h-[48px] flex items-center justify-center px-4 cursor-pointer transition-colors"
                  aria-label={lang === 'en' ? 'Subscribe to newsletter' : 'Berlangganan buletin'}
                  id="btn-newsletter-subscribe"
                >
                  <Send size={14} />
                </button>
              </form>
              {emailError && (
                <p className="text-[11px] font-mono text-red-700">{emailError}</p>
              )}
            </div>
          )}
        </div>

      </div>

      {/* SEO Internal Navigation Strip: Core Pages */}
      <nav
        aria-label={lang === 'en' ? 'Footer navigation' : 'Navigasi footer'}
        className="max-w-7xl mx-auto px-6 md:px-12 pt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] font-mono uppercase tracking-wider text-stone-600"
      >
        {(
          [
            { id: 'home', en: 'Home', idLabel: 'Beranda' },
            { id: 'tours', en: 'Tour Packages', idLabel: 'Paket Tour' },
            { id: 'custom-tour', en: 'Customize Tour', idLabel: 'Custom Tour' },
            { id: 'about', en: 'About Us', idLabel: 'Tentang Kami' },
            { id: 'whyus', en: 'Why Us & FAQ', idLabel: 'Keunggulan & FAQ' },
            { id: 'gallery', en: 'Gallery', idLabel: 'Galeri' },
            { id: 'blog', en: 'Travel Journal', idLabel: 'Blog & Artikel' },
            { id: 'contact', en: 'Contact', idLabel: 'Kontak' },
          ] as Array<{ id: AppPage; en: string; idLabel: string }>
        ).map((item) => (
          <a
            key={item.id}
            href={getPathForRoute(item.id)}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onNavigate) {
                e.preventDefault();
                onNavigate(item.id);
              }
            }}
            className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors"
          >
            {lang === 'en' ? item.en : item.idLabel}
          </a>
        ))}
      </nav>

      {/* SEO Internal Navigation Strip: All 17 Private Tour Packages */}
      <nav
        aria-label={lang === 'en' ? 'All Bali and Ubud tour packages' : 'Semua paket tour Bali dan Ubud'}
        className="max-w-7xl mx-auto px-6 md:px-12 pt-4 pb-2"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-600 font-semibold mb-2">
          {lang === 'en' ? 'Private Bali & Ubud Tour Packages:' : 'Semua Paket Tour Privat Bali & Ubud:'}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-700">
          {experiences.map((exp) => (
            <a
              key={exp.id}
              href={getPathForRoute('tour-detail', exp.id)}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onSelectExperience) {
                  e.preventDefault();
                  onSelectExperience(exp.id);
                }
              }}
              className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 underline-offset-4 hover:underline transition-colors"
            >
              {exp.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Copyright area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-5 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-stone-600 gap-4">
        <span>© {new Date().getFullYear()} {BRAND.name}. {lang === 'en' ? 'All Rights Reserved.' : 'Hak Cipta Dilindungi.'}</span>
        
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <span className="flex items-center space-x-1.5">
            <Globe size={12} />
            <span>Bali, Indonesia</span>
          </span>
          <a
            href={`mailto:${BRAND.email}`}
            className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors"
          >
            {BRAND.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
