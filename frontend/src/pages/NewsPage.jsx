import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:5000/api';
const SERVER_BASE = 'http://localhost:5000';

const DEFAULT_NEWS = [
  {
    id: 'default-1',
    title_en: 'Island-wide Mental Health & Family Resilience Clinics Now Open',
    content_en:
      'Free, confidential individual and family counseling clinics are now operating across all 25 District Secretariats Monday to Friday from 8.30 A.M. to 4.15 P.M. Call 1920 / 1926 for support.',
    published_date: '2026-12-30',
    images: [
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    ],
    word_doc_url: null,
    word_doc_name: null,
  },
];

export default function NewsPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(`${API_BASE}/news`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setNewsList(data);
          } else {
            setNewsList(DEFAULT_NEWS);
          }
        } else {
          setNewsList(DEFAULT_NEWS);
        }
      } catch (err) {
        console.error('Error fetching news:', err);
        setNewsList(DEFAULT_NEWS);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const resolveUrl = (url) => {
    if (!url) return '';
    return url.startsWith('http') ? url : `${SERVER_BASE}${url}`;
  };

  return (
    <main className="min-h-screen bg-gov-beige py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="text-center">
          <span className="inline-block bg-gov-yellow text-gov-brown text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
            Updates &amp; Announcements
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gov-brown mt-2">
            News &amp; Media
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Latest updates, events, photos, and official notices from the Counseling Division
          </p>
          <div className="w-20 h-1 bg-gov-brown mx-auto mt-4 rounded-full" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12 text-sm font-semibold text-gov-brown">
            Loading latest news...
          </div>
        )}

        {/* News List */}
        {!loading && (
          <div className="space-y-6">
            {newsList.map((item) => {
              const images = Array.isArray(item.images) ? item.images : [];
              const dateText = item.published_date
                ? new Date(item.published_date).toLocaleDateString('en-LK', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : null;

              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-gov-border shadow-sm p-6 sm:p-8 space-y-4"
                >
                  <div className="space-y-2">
                    {dateText && (
                      <span className="inline-block text-[11px] font-bold text-gov-olive bg-gov-cream border border-gov-border/60 px-2.5 py-0.5 rounded">
                        <i className="fa-regular fa-calendar mr-1.5" />
                        {dateText}
                      </span>
                    )}
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gov-brown leading-snug">
                      {item.title_en}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                      {item.content_en}
                    </p>
                  </div>

                  {/* Up to 5 Images Grid */}
                  {images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
                      {images.map((imgUrl, idx) => {
                        const fullUrl = resolveUrl(imgUrl);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setPreviewImage(fullUrl)}
                            className="group relative h-28 sm:h-32 rounded-xl overflow-hidden border border-gov-border/60 bg-gov-cream focus:outline-none focus:ring-2 focus:ring-gov-brown"
                          >
                            <img
                              src={fullUrl}
                              alt={`${item.title_en} - photo ${idx + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                e.currentTarget.src =
                                  'https://placehold.co/400x300/E8D7B9/6E4B0B?text=Image';
                              }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Word Document Attachment */}
                  {item.word_doc_url && (
                    <div className="pt-2 border-t border-gov-border/50">
                      <a
                        href={resolveUrl(item.word_doc_url)}
                        target="_blank"
                        rel="noreferrer"
                        download={item.word_doc_name || true}
                        className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold px-4 py-2 rounded-lg transition"
                      >
                        <i className="fa-solid fa-file-word text-sm" />
                        <span>{item.word_doc_name || 'Download Attached Word Document'}</span>
                        <i className="fa-solid fa-download text-[10px] ml-1" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}

            {newsList.length === 0 && (
              <div className="bg-white rounded-2xl border border-gov-border p-10 text-center text-sm text-slate-500">
                No news announcements published yet.
              </div>
            )}
          </div>
        )}

        {/* Back to Home Link */}
        <div className="text-center pt-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-gov-brown bg-gov-yellow hover:brightness-95 px-5 py-2.5 rounded-full transition shadow-sm"
          >
            <i className="fa-solid fa-arrow-left" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center"
              aria-label="Close image preview"
            >
              <i className="fa-solid fa-xmark" />
            </button>
            <img
              src={previewImage}
              alt="News Preview"
              className="max-h-[80vh] w-auto rounded-xl shadow-2xl border border-white/20"
            />
          </div>
        </div>
      )}
    </main>
  );
}