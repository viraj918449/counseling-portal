import { useLanguage } from '../context/LanguageContext';

export default function NewsPage() {
  const { t } = useLanguage();

  return (
    <section className="bg-gov-beige py-12 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-gov-border pb-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown">{t.latestNews}</h2>
        </div>

        <article className="bg-white rounded-xl p-6 border border-gov-border shadow-sm space-y-2">
          <span className="inline-block bg-gov-brown text-white text-[11px] font-bold px-3 py-1 rounded">
            Announcement
          </span>
          <h3 className="text-lg font-bold text-gov-brown">
            Island-wide Mental Health &amp; Family Resilience Clinics Now Open
          </h3>
          <p className="text-sm text-gov-text/85 leading-relaxed">
            Island-wide Mental Health &amp; Family Resilience Clinics are now open across all 25 District Secretariats.
            Call 1920 / 1926 for free and confidential support.
          </p>
        </article>
      </div>
    </section>
  );
}