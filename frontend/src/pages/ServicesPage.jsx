import { useEffect, useState } from 'react';
import { getFaqs } from '../services/api';

const DEFAULT_FAQS = [
  {
    id: 'default-1',
    q: 'What counseling services are provided by the Counseling Division?',
    a: 'We offer free, confidential individual & family counseling, youth and adolescent guidance, psychosocial first aid during crises, community empowerment workshops, and addiction recovery referrals across all 25 districts.',
  },
  {
    id: 'default-2',
    q: 'Is my personal information kept strictly confidential?',
    a: 'Yes. Every certified counseling officer operates under the National Code of Ethics, ensuring complete privacy and confidentiality for all clients and families.',
  },
  {
    id: 'default-3',
    q: 'What is the procedure for drug addiction rehabilitation referrals?',
    a: 'Our district officers conduct an initial confidential assessment, provide motivational counseling for both the individual and family, and arrange structured referrals to accredited national rehabilitation centers.',
  },
  {
    id: 'default-4',
    q: 'Where are the district counseling centers located?',
    a: 'Counseling units operate inside all 25 District Secretariats and selected Divisional Secretariats island-wide, open Monday to Friday from 8.30 A.M. to 4.15 P.M.',
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [faqs, setFaqs] = useState(DEFAULT_FAQS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFaqs()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setFaqs(
            data.map((item) => ({
              id: item.id,
              q: item.question_en,
              a: item.answer_en,
            }))
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading FAQs:', err);
        setLoading(false);
      });
  }, []);

  const pillars = [
    {
      title: 'Individual & Family Counseling',
      desc: 'Confidential one-on-one and family therapy to resolve interpersonal challenges, stress, and emotional distress.',
    },
    {
      title: 'Psychosocial Support',
      desc: 'Rapid psychological first aid, crisis intervention, and trauma care delivered by certified district counseling officers.',
    },
    {
      title: 'Community Empowerment',
      desc: 'Coordinating village-level mental wellness workshops, youth mentorship, and social security guidance programs.',
    },
  ];

  return (
    <>
      {/* Three Core Pillar Cards */}
      <section
        className="relative py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,75,11,0.35), rgba(58,43,18,0.45)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-gov-yellow/95 border-2 border-gov-brown rounded-xl p-6 text-center shadow-xl"
            >
              <h3 className="text-lg font-extrabold text-gov-brown mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-gov-text leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQs (Live from PostgreSQL) */}
      <section className="bg-gov-beige py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown text-center mb-8">
            FAQs
          </h2>

          {loading && (
            <p className="text-sm text-gov-text/70 text-center mb-4">
              Loading FAQs...
            </p>
          )}

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.id || idx}
                  className="bg-white rounded-lg border border-gov-border/60 shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-gov-brown"
                  >
                    <span>{item.q}</span>
                    <i
                      className={`fa-solid fa-chevron-right text-xs transition-transform ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <p className="pb-4">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}