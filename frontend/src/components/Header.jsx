import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import counsellingLogo from '../assets/counselling.jpeg';

export default function Header() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', label: t.navHome },
    { to: '/about', label: t.navAbout },
    { to: '/services', label: t.navServices },
    { to: '/programs', label: t.navPrograms },
    { to: '/download', label: t.navDownload },
    { to: '/news', label: t.navNews },
    { to: '/contact', label: t.navContact },
  ];

  const navClass = ({ isActive }) => `nav-item ${isActive ? 'active' : ''}`;

  return (
    <>
      {/* 1. TOP UTILITY STRIP */}
      <div className="bg-gov-brown text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href="mailto:info@counseling.gov.lk" className="flex items-center gap-1.5 hover:underline">
              <i className="fa-regular fa-envelope" />
              <span>info@counseling.gov.lk</span>
            </a>
            <span className="flex items-center gap-1.5 font-medium">
              <i className="fa-solid fa-phone text-[11px]" />
              <span>011 286 2441</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/counselingsrilanka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition"
            >
              <i className="fa-brands fa-facebook-f text-[11px]" />
            </a>
            <a
              href="https://youtube.com/@counselingsrilanka3094?si=G_jx8r3my-7eJa7R"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition"
            >
              <i className="fa-brands fa-youtube text-[11px]" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. OFFICIAL MASTHEAD & 3. NAVIGATION BAR */}
      <header className="bg-gov-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 sm:gap-4">
            <img
              src={counsellingLogo}
              alt="Counseling Division Logo"
              className="sl-emblem shrink-0"
            />
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gov-brown leading-tight">
                {t.siteTitle}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-gov-olive leading-snug">
                {t.ministryName}
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Bar */}
        <nav className="border-b border-gov-border/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-8 py-3 text-sm font-semibold text-gov-text">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === '/'} className={navClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Mobile Nav Header */}
            <div className="flex lg:hidden items-center justify-between py-2.5">
              <span className="text-sm font-bold text-gov-brown">Menu</span>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded bg-gov-brown text-white"
                aria-label="Toggle menu"
              >
                <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} />
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
              <div className="lg:hidden pb-4 space-y-1 text-sm font-semibold">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-2 px-3 rounded ${
                        isActive ? 'bg-gov-brown text-white' : 'hover:bg-gov-sand'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}