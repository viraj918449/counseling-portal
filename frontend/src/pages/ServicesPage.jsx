import React from 'react';

const services = [
  {
    icon: 'fa-people-group',
    bg: 'bg-navy',
    title: 'Individual & Family Counseling',
    desc: 'Confidential one-on-one and family therapy to resolve interpersonal conflicts, marital stress, and emotional distress.',
  },
  {
    icon: 'fa-graduation-cap',
    bg: 'bg-maroon',
    title: 'Youth & Adolescent Guidance',
    desc: 'Career guidance, exam stress management, and behavioral mentorship tailored for school-aged youth and young adults.',
  },
  {
    icon: 'fa-hand-holding-heart',
    bg: 'bg-navy',
    title: 'Psychosocial Support',
    desc: 'Rapid psychological first aid and trauma counseling for communities affected by natural disasters or sudden crises.',
  },
  {
    icon: 'fa-seedling',
    bg: 'bg-maroon',
    title: 'Community Empowerment Programs',
    desc: 'Village-level awareness workshops promoting self-motivation, financial resilience, and positive mental health.',
  },
  {
    icon: 'fa-kit-medical',
    bg: 'bg-navy',
    title: 'Addiction Recovery Referral',
    desc: 'Assessment, motivational counseling, and structured referral pathways for substance abuse rehabilitation and family support.',
  },
  {
    icon: 'fa-person-cane',
    bg: 'bg-maroon',
    title: 'Elderly & Social Welfare Counseling',
    desc: 'Compassionate emotional support and social security guidance for senior citizens and differently-abled individuals.',
  },
];

export default function ServicesPage({ onOpenBooking }) {
  return (
    <section className="py-16 sm:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-maroon font-bold text-xs uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">Core Counseling Services</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-gold transition flex flex-col">
              <div className={`w-12 h-12 rounded-lg ${s.bg} text-gold flex items-center justify-center text-xl mb-4`}>
                <i className={`fa-solid ${s.icon}`}></i>
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">{s.desc}</p>
              <button
                onClick={() => onOpenBooking(s.title)}
                className="text-sm font-bold text-maroon hover:text-navy transition flex items-center gap-2"
              >
                Request Service <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}