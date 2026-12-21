import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenBooking }) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: t('navHome') },
    { path: '/about', label: t('navAbout') },
    { path: '/services', label: t('navServices') },
    { path: '/directory', label: t('navDirectory') },
    { path: '/bulletins?tab=circulars', label: t('navDownloads') },
    { path: '/bulletins?tab=news', label: t('navNews') },
    { path: '/contact', label: t('navContact') },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-navy text-white shadow-md border-b-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-7 py-3 text-sm font-semibold tracking-wide">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative hover:text-gold transition after:content-[''] after:absolute after:left-0 after:-bottom-3 after:h-[3px] after:bg-gold after:transition-all ${
                    isActive ? 'text-gold after:w-full' : 'after:w-0 hover:after:w-full'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Header */}
        <div className="flex lg:hidden items-center justify-between w-full py-2.5">
          <span className="text-sm font-bold text-gold-light">Navigation Menu</span>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded bg-white/10 hover:bg-white/20 text-white"
            aria-label="Toggle Menu"
          >
            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-white/10">
          <ul className="px-4 py-3 space-y-1 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 px-3 rounded hover:bg-white/10 ${isActive ? 'text-gold font-bold' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-gold text-navy font-bold py-2.5 rounded-lg"
              >
                Book a Counseling Session
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}