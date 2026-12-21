import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ onOpenBooking }) {
  const { t } = useLanguage();
  const [slide, setSlide] = useState(0);
  const [counts, setCounts] = useState({ families: 0, districts: 0, counselors: 0, workshops: 0 });
  const statsRef = useRef(null);
  const countedRef = useRef(false);

  const slides = [
    {
      img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1600&q=80',
      badge: 'Official National Service',
      badgeIcon: 'fa-shield-halved',
      title: t('hero1Title'),
      desc: 'Empowering individuals, families, and communities across all 25 districts of Sri Lanka through professional counseling services.',
    },
    {
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=80',
      badge: 'Family & Youth Guidance',
      badgeIcon: 'fa-people-roof',
      title: 'Building Resilient Families for a Healthy Nation',
      desc: 'Specialized family harmony, youth mentorship, and psychosocial empowerment programs delivered by certified government counselors.',
    },
    {
      img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80',
      badge: 'Capacity Building',
      badgeIcon: 'fa-chalkboard-user',
      title: 'Nationwide Community Awareness & Training',
      desc: 'Over 1,240 workshops conducted across rural and urban communities to promote mental well-being and reduce stigma.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setSlide((prev) => (prev + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !countedRef.current) {
          countedRef.current = true;
          const targets = { families: 42850, districts: 25, counselors: 180, workshops: 1240 };
          Object.keys(targets).forEach((key) => {
            let current = 0;
            const step = Math.max(1, Math.ceil(targets[key] / 60));
            const interval = setInterval(() => {
              current += step;
              if (current >= targets[key]) {
                setCounts((prev) => ({ ...prev, [key]: targets[key] }));
                clearInterval(interval);
              } else {
                setCounts((prev) => ({ ...prev, [key]: current }));
              }
            }, 25);
          });
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Slider */}
      <section className="relative h-[460px] sm:h-[520px] lg:h-[560px] bg-navy-dark overflow-hidden">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              slide === idx ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
          >
            <img src={s.img} alt={s.title} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-transparent"></div>
            <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-2xl text-white space-y-5">
                <span className="inline-flex items-center gap-2 bg-maroon/90 border border-gold/60 text-gold-light text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  <i className={`fa-solid ${s.badgeIcon} text-gold`}></i> {s.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">{s.title}</h2>
                <p className="text-sm sm:text-lg text-slate-200 leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => onOpenBooking()}
                    className="bg-gold hover:bg-amber-500 text-navy font-bold px-6 py-3 rounded-lg shadow-lg transition flex items-center gap-2"
                  >
                    <i className="fa-regular fa-calendar-check"></i> Book a Counseling Session
                  </button>
                  <a
                    href="tel:1920"
                    className="bg-white/15 hover:bg-white/25 border border-white/40 text-white font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
                  >
                    <i className="fa-solid fa-phone text-gold"></i> Emergency Helpline 1920
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button onClick={() => setSlide((slide - 1 + slides.length) % slides.length)} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-gold hover:text-navy text-white transition flex items-center justify-center z-10">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button onClick={() => setSlide((slide + 1) % slides.length)} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-gold hover:text-navy text-white transition flex items-center justify-center z-10">
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSlide(idx)}
              className={`h-2 rounded-full transition-all ${slide === idx ? 'w-8 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Access Strip */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={() => onOpenBooking()} className="bg-white rounded-xl p-5 shadow-lg border-b-4 border-navy hover:border-gold hover:-translate-y-1 transition text-left flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-lg bg-navy/10 text-navy flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:text-gold transition">
              <i className="fa-regular fa-calendar-check text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold text-navy text-sm">Online Appointment</h3>
              <p className="text-xs text-slate-500 mt-0.5">Schedule a private session</p>
            </div>
          </button>

          <a href="tel:1920" className="bg-white rounded-xl p-5 shadow-lg border-b-4 border-maroon hover:border-gold hover:-translate-y-1 transition flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-lg bg-maroon/10 text-maroon flex items-center justify-center shrink-0 group-hover:bg-maroon group-hover:text-gold transition">
              <i className="fa-solid fa-phone-volume text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold text-navy text-sm">24/7 Helpline (1920)</h3>
              <p className="text-xs text-slate-500 mt-0.5">Immediate crisis support</p>
            </div>
          </a>

          <Link to="/directory" className="bg-white rounded-xl p-5 shadow-lg border-b-4 border-navy hover:border-gold hover:-translate-y-1 transition flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-lg bg-navy/10 text-navy flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:text-gold transition">
              <i className="fa-solid fa-location-dot text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold text-navy text-sm">Find a Counselor</h3>
              <p className="text-xs text-slate-500 mt-0.5">25 District Centers</p>
            </div>
          </Link>

          <Link to="/bulletins?tab=circulars" className="bg-white rounded-xl p-5 shadow-lg border-b-4 border-gold hover:border-navy hover:-translate-y-1 transition flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-navy transition">
              <i className="fa-solid fa-file-arrow-down text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold text-navy text-sm">Download Circulars</h3>
              <p className="text-xs text-slate-500 mt-0.5">Official PDFs &amp; Policies</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Impact Statistics */}
      <section ref={statsRef} className="mt-16 py-16 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="p-4">
            <div className="text-4xl sm:text-5xl font-extrabold text-gold">{counts.families.toLocaleString()}+</div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 mt-2">Families Counseled</div>
          </div>
          <div className="p-4">
            <div className="text-4xl sm:text-5xl font-extrabold text-gold">{counts.districts}+</div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 mt-2">Districts Covered</div>
          </div>
          <div className="p-4">
            <div className="text-4xl sm:text-5xl font-extrabold text-gold">{counts.counselors}+</div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 mt-2">Certified Counselors</div>
          </div>
          <div className="p-4">
            <div className="text-4xl sm:text-5xl font-extrabold text-gold">{counts.workshops.toLocaleString()}+</div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 mt-2">Community Workshops</div>
          </div>
        </div>
      </section>
    </>
  );
}