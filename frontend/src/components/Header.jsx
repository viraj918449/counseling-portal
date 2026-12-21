import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ onOpenBooking, onShowToast }) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [logoFailed, setLogoFailed] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onShowToast(`Searching portal for "${searchQuery.trim()}"...`);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Emblems & Title */}
        <Link to="/" className="flex items-center gap-3 sm:gap-4 group">
          <div className="w-14 h-16 sm:w-16 sm:h-20 shrink-0 flex items-center justify-center">
            <img
              src="/sl-emblem.png"
              alt="State Emblem of Sri Lanka"
              className="h-[55px] md:h-[75px] w-auto object-contain block"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Emblem_of_Sri_Lanka.svg/200px-Emblem_of_Sri_Lanka.svg.png';
              }}
            />
          </div>

          <div className="hidden sm:block h-14 w-px bg-slate-300"></div>

          <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-surface border-2 border-gold p-1 shadow-sm flex items-center justify-center overflow-hidden">
            {!logoFailed ? (
              <img
                src="https://counseling.stateminsamurdhi.gov.lk/images/logo.png"
                alt="Counseling Division Official Logo"
                className="w-full h-full object-contain rounded-full"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-label="Counseling Division Official Crest">
                <circle cx="50" cy="50" r="46" fill="#0B2D5B" stroke="#D4A017" strokeWidth="3.5" />
                <circle cx="50" cy="50" r="37" fill="#7A1C2E" stroke="#F3E3B3" strokeWidth="1.5" />
                <path d="M24 58 C24 72, 42 78, 50 78 C58 78, 76 72, 76 58 C68 62, 60 64, 50 64 C40 64, 32 62, 24 58Z" fill="#D4A017" />
                <path d="M50 24 C42 36, 40 48, 50 58 C60 48, 58 36, 50 24Z" fill="#F3E3B3" />
                <path d="M35 34 C34 45, 38 53, 47 58 C42 48, 40 40, 35 34Z" fill="#D4A017" />
                <path d="M65 34 C66 45, 62 53, 53 58 C58 48, 60 40, 65 34Z" fill="#D4A017" />
              </svg>
            )}
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-maroon">{t('govLabel')}</p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy leading-tight group-hover:text-maroon transition">
              {t('siteTitle')}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
              {t('ministryName')}
            </p>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block mt-0.5">
              උපදේශන අංශය | ஆலோசனைப் பிரிவு
            </p>
          </div>
        </Link>

        {/* Search Bar & CTA */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <form onSubmit={handleSearch} className="relative flex-1 lg:w-56">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portal..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition"
            />
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          </form>
          <a
            href="tel:1926"
            className="hidden xl:inline-flex items-center gap-2 bg-navy/5 border border-navy/20 text-navy text-xs font-extrabold px-3.5 py-2.5 rounded-lg hover:bg-navy hover:text-gold transition shrink-0"
            title="National Mental Health Helpline"
          >
            <i className="fa-solid fa-phone-volume text-maroon"></i> 1926
          </a>
          <button
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow transition shrink-0"
          >
            <i className="fa-regular fa-calendar-check text-gold"></i>
            <span>{t('bookBtnHeader')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}