import React from 'react';

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Director's Message */}
          <div className="lg:col-span-7 bg-surface rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-6">
            <div className="sm:w-44 shrink-0 text-center">
              <div className="w-36 h-44 sm:w-full sm:h-52 mx-auto rounded-xl overflow-hidden border-2 border-gold shadow-md bg-navy">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
                  alt="Director of Counseling Division"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h4 className="font-bold text-navy text-sm mt-3">Dr. N. S. Jayawardena</h4>
              <p className="text-[11px] font-semibold text-maroon uppercase tracking-wide">Director (Counseling)</p>
            </div>
            <div className="space-y-4">
              <div className="inline-block bg-navy text-gold text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                Welcome Message
              </div>
              <h2 className="text-2xl font-extrabold text-navy leading-snug">
                Strengthening Mental Well-Being Across Sri Lanka
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Mental well-being is the cornerstone of a prosperous and harmonious society. Through the Counseling Division, our dedicated network of certified counseling officers delivers ethical, accessible, and strictly confidential psychosocial support to every citizen in need.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                “කෙනෙකුගේ සංවර්ධනය සිතිවිල්ලකින් ආරම්භ වන්නකි” — A person's development begins with a thought.
              </p>
              <div className="pt-2 border-t border-slate-200">
                <p className="text-xl text-navy" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                  N. S. Jayawardena
                </p>
                <p className="text-xs text-slate-500">
                  Director, Counseling Division • Ministry of Rural Development, Social Security and Community Empowerment
                </p>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-md border-t-4 border-maroon border-x border-b border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-lg bg-maroon/10 text-maroon flex items-center justify-center">
                  <i className="fa-solid fa-eye"></i>
                </span>
                <h3 className="text-xl font-extrabold text-navy">Our Vision</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                A mentally healthy, resilient, and empowered Sri Lankan society capable of contributing productively to sustainable national development.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md border-t-4 border-gold border-x border-b border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
                  <i className="fa-solid fa-bullseye"></i>
                </span>
                <h3 className="text-xl font-extrabold text-navy">Our Mission</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To formulate national counseling policies, prevent mental imbalances, deliver therapeutic counseling services, and coordinate community-level psychosocial empowerment programs with the highest ethical standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}