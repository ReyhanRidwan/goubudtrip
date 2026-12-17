import React, { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import { useLanguage } from '../i18n';

const COOKIE_CONSENT_KEY = 'goubudtrip_cookie_consent';

export default function CookieNotice() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleDismiss = (status: 'accepted' | 'dismissed') => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, status);
    } catch {
      // Ignore storage access restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      id="cookie-consent-notice"
      role="region"
      aria-label={lang === 'en' ? 'Cookie notice' : 'Pemberitahuan cookie'}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-40 bg-[#FAF7F2]/95 backdrop-blur-md border border-stone-200 rounded-lg p-4 shadow-lg shadow-stone-900/10 text-left animate-fade-in"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-sm bg-gold-500/10 border border-gold-500/25 text-gold-700 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Cookie size={16} />
        </div>

        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-700 font-bold pt-1">
              {lang === 'en' ? 'Cookie Notice' : 'Pemberitahuan Cookie'}
            </p>
            <button
              type="button"
              onClick={() => handleDismiss('dismissed')}
              aria-label={lang === 'en' ? 'Dismiss cookie notice' : 'Tutup pemberitahuan cookie'}
              className="text-stone-500 hover:text-stone-900 transition-colors min-w-[48px] min-h-[48px] -mr-2 -mt-2 flex items-center justify-center cursor-pointer flex-shrink-0"
            >
              <X size={16} />
            </button>
          </div>

          <p className="font-sans text-xs text-stone-700 leading-relaxed">
            {lang === 'en'
              ? 'We use essential and analytics cookies to remember your preferences and improve your Bali tour booking experience.'
              : 'Kami menggunakan cookie esensial dan analitik untuk menyimpan preferensi Anda serta meningkatkan pengalaman pemesanan tur Bali.'}
          </p>

          <div className="flex items-center justify-end gap-2 pt-0.5">
            <button
              type="button"
              id="btn-cookie-accept"
              onClick={() => handleDismiss('accepted')}
              className="bg-gold-600 hover:bg-gold-700 text-white font-mono text-[10px] uppercase tracking-[0.18em] font-bold px-5 min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-sm transition-colors shadow-xs cursor-pointer active:scale-95"
            >
              {lang === 'en' ? 'Accept' : 'Mengerti'}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
