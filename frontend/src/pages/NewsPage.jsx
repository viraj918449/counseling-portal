import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getNews } from '../services/api';

const DEFAULT_NEWS = [
  {
    id: 'default-1',
    category: 'Announcement',
    title_en: 'Island-wide Mental Health & Family Resilience Clinics Now Open',
    title_si: 'දිවයින පුරා මානසික සෞඛ්‍ය සහ පවුල් ඔරොත්තු දීමේ සායන දැන් විවෘතයි',
    title_ta: 'நாடு தழுவிய மனநல மற்றும் குடும்ப நலச் சிகிச்சை நிலையங்கள் இப்போது திறக்கப்பட்டுள்ளன',
    content_en:
      'Island-wide Mental Health & Family Resilience Clinics are now open across all 25 District Secretariats. Call 1920 / 1926 for free and confidential support.',
  },
];

export default function NewsPage() {
  const { t, lang } = useLanguage();
  const [newsList, setNewsList] = useState(DEFAULT_NEWS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setNewsList(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading news:', err);
        setLoading(false);
      });
  }, []);

  const getTitle = (item) => {
    if (lang === 'si' && item.title_si) return item.title_si;
    if (lang === 'ta' && item.title_ta) return item.title_ta;
    return item.title_en;
  };

  return (
    <section className="bg-gov-beige py-12 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-gov-border pb-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown">
            {t.latestNews}
          </h2>
        </div>

        {loading && (
          <p className="text-sm text-gov-text/70">Loading latest news...</p>
        )}

        <div className="space-y-4">
          {newsList.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl p-6 border border-gov-border shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block bg-gov-brown text-white text-[11px] font-bold px-3 py-1 rounded">
                  {item.category || 'Announcement'}
                </span>
                {item.created_at && (
                  <span className="text-xs text-slate-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-gov-brown">
                {getTitle(item)}
              </h3>
              <p className="text-sm text-gov-text/85 leading-relaxed">
                {item.content_en}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}