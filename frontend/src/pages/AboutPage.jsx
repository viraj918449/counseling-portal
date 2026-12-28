import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const API_BASE = 'http://localhost:5000';

export default function AboutPage() {
  const { t } = useLanguage();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/leaders`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load leaders');
        return res.json();
      })
      .then((data) => {
        setLeaders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading leaders:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-gov-beige py-12 min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-gov-border pb-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown">
            {t.leadingRepresentatives || 'Leading Representatives'}
          </h2>
        </div>

        {loading && (
          <p className="text-sm text-gov-text/70">Loading representatives...</p>
        )}

        {error && (
          <p className="text-sm text-red-600">
            Could not load data from the server. Make sure the backend is running.
          </p>
        )}

        {!loading && !error && leaders.length === 0 && (
          <p className="text-sm text-gov-text/70">
            No representatives added yet.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders.map((leader) => (
            <div
              key={leader.id}
              className="bg-white rounded-xl p-6 border border-gov-border shadow-sm text-center space-y-3"
            >
              {leader.image_url ? (
                <img
                  src={
                    leader.image_url.startsWith('http')
                      ? leader.image_url
                      : `${API_BASE}${leader.image_url}`
                  }
                  alt={leader.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover border-2 border-gov-brown"
                />
              ) : (
                <div className="w-28 h-28 mx-auto rounded-full bg-gov-beige border-2 border-gov-brown flex items-center justify-center text-gov-brown font-bold text-2xl">
                  {leader.name?.charAt(0) || '?'}
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-gov-brown">{leader.name}</h3>
                <p className="text-sm text-gov-text/80">{leader.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}