import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function TopBar() {
  const { lang, setLang, setFontSize, t } = useLanguage();

  return (
    <div className="bg-navy-dark text-white text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Skip & Hotline */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a href="#main-content" className="underline hover:text-gold transition font-medium">
            {t('skip')}
          </a>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="flex items-center gap-1.5 text-gold-light font-semibold">
            <i className="fa-solid fa-phone-volume text-gold"></i>
            <span>{t('hotline')}</span>
          </span>
          <span className="hidden md:inline text-white/30">|</span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-300">
            <i className="fa-regular fa-clock text-gold"></i>
            <span>{t('officeHours')}</span>
          </span>
        </div>

        {/* Right: Font Size & Language Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/10 rounded px-1.5 py-0.5 gap-1" aria-label="Text size controls">
            <button onClick={() => setFontSize(14)} className="px-1.5 py-0.5 hover:text-gold font-semibold transition" title="Decrease font size">A-</button>
            <button onClick={() => setFontSize(16)} className="px-1.5 py-0.5 hover:text-gold font-bold transition border-x border-white/20" title="Default font size">A</button>
            <button onClick={() => setFontSize(18)} className="px-1.5 py-0.5 hover:text-gold font-extrabold transition" title="Increase font size">A+</button>
          </div>
          <div className="flex items-center bg-white/10 rounded-full p-0.5">
            {[
              { code: 'si', label: 'සිංහල' },
              { code: 'ta', label: 'தமிழ்' },
              { code: 'en', label: 'English' },
            ].map((item) => (
              <button
                key={item.code}
                onClick={() => setLang(item.code)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition ${
                  lang === item.code ? 'bg-gold text-navy' : 'text-white hover:text-gold'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}