export default function ProgramsPage({ showToast }) {
  const gallery = [
    {
      src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80',
      alt: 'Workshop session',
      fallback: 'https://placehold.co/500x320/E8D7B9/6E4B0B?text=Workshop+1',
    },
    {
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
      alt: 'National forum',
      fallback: 'https://placehold.co/500x320/E8D7B9/6E4B0B?text=Workshop+2',
    },
    {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
      alt: 'Counselor briefing',
      fallback: 'https://placehold.co/500x320/E8D7B9/6E4B0B?text=Workshop+3',
    },
  ];

  const videos = [
    {
      category: 'Counseling',
      title: 'National Mental Health Awareness Statement 2026',
      toast: 'Playing video: World Mental Health Day Statement',
      img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80',
    },
    {
      category: 'Family Support',
      title: 'Building resilient and supportive rural families',
      toast: 'Playing video: Family Harmony & Communication',
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=500&q=80',
    },
    {
      category: 'Youth Guidance',
      title: 'Managing exam stress & career pathways workshop',
      toast: 'Playing video: Youth Stress Management',
      img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80',
    },
    {
      category: 'Media Briefing',
      title: 'Awareness program on Counseling Division services',
      toast: 'Playing video: District Counseling Outreach',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80',
    },
  ];

  return (
    <>
      {/* Featured Programs */}
      <section className="bg-gov-sand py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gov-ivory rounded-xl overflow-hidden border border-gov-border shadow-md">
            <div className="relative h-64 bg-gov-brown">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80"
                alt="National Family Empowerment Program"
                className="w-full h-full object-cover opacity-90"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/800x400/6E4B0B/FFFFFF?text=Family+Empowerment';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gov-brown/95 via-gov-brown/40 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold text-gov-yellow uppercase">2026 National Initiative</span>
                <h3 className="text-xl font-extrabold mt-1">National Mental Health &amp; Family Empowerment Program</h3>
                <p className="text-xs text-white/90 mt-1">පවුල් සවිබලගැන්වීමේ හා මානසික සුවතා ජාතික වැඩසටහන</p>
              </div>
            </div>
          </div>

          <div className="bg-gov-ivory rounded-xl overflow-hidden border border-gov-border shadow-md">
            <div className="relative h-64 bg-val-blue">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                alt="Community Awareness Campaign"
                className="w-full h-full object-cover opacity-90"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/800x400/0F5298/FFFFFF?text=Awareness+Campaign';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-val-blue/95 via-val-blue/40 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold text-gov-yellow uppercase">Public Awareness</span>
                <h3 className="text-xl font-extrabold mt-1">Youth Guidance &amp; Positive Living Campaigns</h3>
                <p className="text-xs text-white/90 mt-1">සිහිනුවණින් යුතු අනාගතයක් — Together we build resilience.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-gov-sand pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-md border border-gov-border/60 grid sm:grid-cols-3 gap-4">
            {gallery.map((item, idx) => (
              <img
                key={idx}
                src={item.src}
                alt={item.alt}
                className="w-full h-48 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = item.fallback;
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Video & Media Grid */}
      <section className="bg-gov-beige py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {videos.map((vid, idx) => (
            <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gov-border/60">
              <div className="relative h-36 bg-gov-brown">
                <img src={vid.img} alt={vid.category} className="w-full h-full object-cover opacity-80" />
                <button
                  onClick={() => showToast(vid.toast)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="w-11 h-11 rounded-full bg-white/90 text-gov-brown flex items-center justify-center shadow-lg">
                    <i className="fa-solid fa-play ml-0.5" />
                  </span>
                </button>
              </div>
              <div className="p-3.5">
                <h4 className="font-bold text-xs text-gov-brown">{vid.category}</h4>
                <p className="text-[11px] text-slate-600 mt-1">{vid.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}