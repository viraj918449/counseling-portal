import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const newsItems = [
  {
    img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    date: 'December 10, 2026',
    title: 'World Mental Health Week 2026 National Launch',
    summary: 'Island-wide counseling clinics and public awareness drives inaugurated at Battaramulla.',
    body: 'The Counseling Division launched its annual World Mental Health Week program with participation from all 25 district offices. Free psychosocial consultations and school outreach programs are scheduled throughout the month.',
  },
  {
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    date: 'November 28, 2026',
    title: 'Public Consultation on National Counseling Policy Draft',
    summary: 'Stakeholders and professionals invited to review the updated national policy framework.',
    body: 'The Ministry invites written submissions from accredited counseling practitioners, academic institutions, and civil society organizations regarding the 2027-2031 National Policy Draft for Psychological Counseling Services.',
  },
  {
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80',
    date: 'November 14, 2026',
    title: 'New Cohort of 45 District Counselors Certified',
    summary: 'Advanced trauma-informed counseling certification completed in Kandy and Matale.',
    body: 'Forty-five government counseling officers completed a 6-month specialized certification in trauma-informed psychosocial care, strengthening rapid-response capacity across rural divisions.',
  },
];

const circulars = [
  { no: 'MRDS/CD/2026/14', title: 'Code of Ethics & Professional Conduct for Counseling Officers', date: '2026-12-02', size: 'PDF • 1.4 MB' },
  { no: 'MRDS/CD/2026/11', title: 'Guidelines for Disaster-Affected Psychosocial First Aid', date: '2026-10-18', size: 'PDF • 2.1 MB' },
  { no: 'MRDS/CD/2026/08', title: 'National Counseling Handbook (Upadeshana Edition)', date: '2026-08-05', size: 'PDF • 4.6 MB' },
];

export default function BulletinsPage({ onShowToast }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') || 'news');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab) setTab(paramTab);
  }, [searchParams]);

  const handleTabChange = (newTab) => {
    setTab(newTab);
    setSearchParams({ tab: newTab });
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-maroon font-bold text-xs uppercase tracking-widest">Government Bulletins</span>
            <h2 className="text-3xl font-extrabold text-navy mt-1">News, Circulars &amp; Events</h2>
          </div>
          <div className="flex flex-wrap border-b border-slate-200">
            {[
              { id: 'news', label: 'Latest News' },
              { id: 'circulars', label: 'Official Circulars' },
              { id: 'events', label: 'Events & Workshops' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => handleTabChange(t.id)}
                className={`px-5 py-2.5 text-sm font-bold rounded-t-lg transition ${
                  tab === t.id
                    ? 'bg-navy text-white border-b-[3px] border-gold'
                    : 'text-slate-600 hover:text-navy'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* News */}
        {tab === 'news' && (
          <div className="grid md:grid-cols-3 gap-6">
            {newsItems.map((n) => (
              <article key={n.title} className="bg-surface rounded-xl overflow-hidden border border-slate-200 shadow-sm flex flex-col">
                <img src={n.img} alt={n.title} className="h-44 w-full object-cover" />
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-maroon mb-1">
                    <i className="fa-regular fa-calendar mr-1"></i> {n.date}
                  </span>
                  <h3 className="font-bold text-navy text-base mb-2">{n.title}</h3>
                  <p className="text-xs text-slate-600 mb-4 flex-1">{n.summary}</p>
                  <button onClick={() => setActiveArticle(n)} className="text-sm font-bold text-navy hover:text-maroon transition text-left">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Circulars */}
        {tab === 'circulars' && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead className="bg-navy text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Circular No.</th>
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">File Info</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm bg-white">
                {circulars.map((c) => (
                  <tr key={c.no} className="hover:bg-surface">
                    <td className="py-3.5 px-4 font-mono font-semibold text-navy">{c.no}</td>
                    <td className="py-3.5 px-4 font-medium">{c.title}</td>
                    <td className="py-3.5 px-4 text-slate-500">{c.date}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-500">{c.size}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onShowToast(`Downloading ${c.no} (${c.size})...`)}
                        className="bg-maroon hover:bg-maroon-dark text-white text-xs font-bold px-3 py-1.5 rounded"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Events */}
        {tab === 'events' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface p-5 rounded-xl border-l-4 border-gold flex gap-4 items-center">
              <div className="bg-navy text-white rounded-lg p-3 text-center min-w-[72px]">
                <div className="text-xs uppercase font-bold text-gold">Dec</div>
                <div className="text-2xl font-extrabold">28</div>
              </div>
              <div>
                <h4 className="font-bold text-navy">Family Resilience Workshop – Matale District</h4>
                <p className="text-xs text-slate-600 mt-1">
                  <i className="fa-solid fa-location-dot text-maroon mr-1"></i> District Secretariat Auditorium, Matale • 10:00 AM
                </p>
              </div>
            </div>
            <div className="bg-surface p-5 rounded-xl border-l-4 border-maroon flex gap-4 items-center">
              <div className="bg-navy text-white rounded-lg p-3 text-center min-w-[72px]">
                <div className="text-xs uppercase font-bold text-gold">Jan</div>
                <div className="text-2xl font-extrabold">12</div>
              </div>
              <div>
                <h4 className="font-bold text-navy">National Counseling Services Day 2027</h4>
                <p className="text-xs text-slate-600 mt-1">
                  <i className="fa-solid fa-location-dot text-maroon mr-1"></i> Sethsiripaya Stage II, Battaramulla • 9:30 AM
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="bg-navy text-white px-6 py-4 flex items-center justify-between border-b-4 border-gold">
              <h3 className="text-xs uppercase font-bold text-gold">{activeArticle.date}</h3>
              <button onClick={() => setActiveArticle(null)} className="text-white hover:text-gold text-2xl leading-none">&times;</button>
            </div>
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-extrabold text-navy">{activeArticle.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{activeArticle.body}</p>
              <button onClick={() => setActiveArticle(null)} className="mt-4 bg-maroon text-white text-xs font-bold px-4 py-2 rounded-lg">
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}