import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const API_BASE = 'http://localhost:5000';

const HERO_SLIDES = [
  {
    badge: 'counseling.stateminsamurdhi.gov.lk',
    title: 'Compassionate & Confidential Counseling Services',
    subtitle:
      'Building mentally resilient individuals, harmonious families, and empowered communities across all 25 districts of Sri Lanka.',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    badge: 'Island-wide Network • 25 Districts',
    title: 'Together We Build Mental Resilience & Hope',
    subtitle:
      'Free psychological first aid, crisis intervention, and family support delivered by certified district counseling officers.',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80',
  },
  {
    badge: 'National Youth & Family Initiative',
    title: 'Empowering Youth & Families for a Brighter Future',
    subtitle:
      'Guidance, awareness campaigns, and confidential rehabilitation referrals under the National Code of Ethics.',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80',
  },
];

const DEFAULT_LEADERS = [
  {
    name: 'Secretary to the Ministry',
    role: 'MRDS Sri Lanka',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Secretary',
  },
  {
    name: 'Director',
    role: 'Counseling Division',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Director',
  },
  {
    name: 'Chief Counseling Officer',
    role: 'National Coordination Unit',
    img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80',
    fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Chief+Officer',
  },
];

const DEFAULT_FAQS = [
  {
    q: 'What counseling services are provided by the Counseling Division?',
    a: 'We offer free, confidential individual & family counseling, youth and adolescent guidance, psychosocial first aid during crises, community empowerment workshops, and addiction recovery referrals across all 25 districts.',
  },
  {
    q: 'Is my personal information kept strictly confidential?',
    a: 'Yes. Every certified counseling officer operates under the National Code of Ethics, ensuring complete privacy and confidentiality for all clients and families.',
  },
  {
    q: 'What is the procedure for drug addiction rehabilitation referrals?',
    a: 'Our district officers conduct an initial confidential assessment, provide motivational counseling for both the individual and family, and arrange structured referrals to accredited national rehabilitation centers.',
  },
  {
    q: 'Where are the district counseling centers located?',
    a: 'Counseling units operate inside all 25 District Secretariats and selected Divisional Secretariats island-wide, open Monday to Friday from 8.30 A.M. to 4.15 P.M.',
  },
];

const DEFAULT_PROGRAMS = [
  {
    badge: '2026 National Initiative',
    title_en: 'National Mental Health & Family Empowerment Program',
    subtitle_si: 'පවුල් සවිබලගැන්වීමේ හා මානසික සුවතා ජාතික වැඩසටහන',
    image_url:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x400/6E4B0B/FFFFFF?text=Family+Empowerment',
    bgClass: 'bg-gov-brown',
    overlayClass: 'from-gov-brown/95 via-gov-brown/40',
  },
  {
    badge: 'Public Awareness',
    title_en: 'Youth Guidance & Positive Living Campaigns',
    subtitle_si: 'සිහිනුවණින් යුතු අනාගතයක් — Together we build resilience.',
    image_url:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x400/0F5298/FFFFFF?text=Awareness+Campaign',
    bgClass: 'bg-val-blue',
    overlayClass: 'from-val-blue/95 via-val-blue/40',
  },
];

const DEFAULT_GALLERY = [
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

const DEFAULT_VIDEOS = [
  {
    category: 'Counseling',
    title: 'National Mental Health Awareness Statement 2026',
    youtubeId: 'YOUR_YOUTUBE_VIDEO_ID_1',
    img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80',
  },
  {
    category: 'Family Support',
    title: 'Building resilient and supportive rural families',
    youtubeId: 'YOUR_YOUTUBE_VIDEO_ID_2',
    img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=500&q=80',
  },
  {
    category: 'Youth Guidance',
    title: 'Managing exam stress & career pathways workshop',
    youtubeId: 'YOUR_YOUTUBE_VIDEO_ID_3',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80',
  },
  {
    category: 'Media Briefing',
    title: 'Awareness program on Counseling Division services',
    youtubeId: 'YOUR_YOUTUBE_VIDEO_ID_4',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80',
  },
];

export default function HomePage({ showToast }) {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  // Live states from PostgreSQL backend
  const [newsList, setNewsList] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);
  const [leaders, setLeaders] = useState(DEFAULT_LEADERS);
  const [faqs, setFaqs] = useState(DEFAULT_FAQS);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [videos, setVideos] = useState(DEFAULT_VIDEOS);

  // Auto-change hero background image every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [newsRes, docsRes, progRes, leadRes, faqRes, galRes, vidRes] =
          await Promise.allSettled([
            fetch(`${API_BASE}/api/news`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/documents`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/programs`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/leaders`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/faqs`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/gallery`).then((r) => (r.ok ? r.json() : [])),
            fetch(`${API_BASE}/api/videos`).then((r) => (r.ok ? r.json() : [])),
          ]);

        if (newsRes.status === 'fulfilled' && Array.isArray(newsRes.value) && newsRes.value.length > 0) {
          setNewsList(newsRes.value);
        }
        if (docsRes.status === 'fulfilled' && Array.isArray(docsRes.value) && docsRes.value.length > 0) {
          setDocuments(docsRes.value);
        }
        if (progRes.status === 'fulfilled' && Array.isArray(progRes.value) && progRes.value.length > 0) {
          setPrograms(progRes.value);
        }
        if (leadRes.status === 'fulfilled' && Array.isArray(leadRes.value) && leadRes.value.length > 0) {
          setLeaders(
            leadRes.value.map((l) => ({
              id: l.id,
              name: l.name,
              role: l.role,
              img: l.image_url
                ? l.image_url.startsWith('http')
                  ? l.image_url
                  : `${API_BASE}${l.image_url}`
                : 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Leader',
              fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Leader',
            }))
          );
        }
        if (faqRes.status === 'fulfilled' && Array.isArray(faqRes.value) && faqRes.value.length > 0) {
          setFaqs(
            faqRes.value.map((f) => ({
              id: f.id,
              q: f.question_en,
              a: f.answer_en,
            }))
          );
        }
        if (galRes.status === 'fulfilled' && Array.isArray(galRes.value) && galRes.value.length > 0) {
          setGallery(
            galRes.value.map((g) => ({
              src: g.image_url.startsWith('http') ? g.image_url : `${API_BASE}${g.image_url}`,
              alt: g.title || 'Event Photo',
              fallback: 'https://placehold.co/500x320/E8D7B9/6E4B0B?text=Event',
            }))
          );
        }
        if (vidRes.status === 'fulfilled' && Array.isArray(vidRes.value) && vidRes.value.length > 0) {
          setVideos(
            vidRes.value.map((v) => ({
              category: v.category,
              title: v.title,
              youtubeId: v.youtube_id,
              img: v.thumbnail_url || `https://img.youtube.com/vi/${v.youtube_id}/hqdefault.jpg`,
            }))
          );
        }
      } catch (err) {
        console.error('Backend fetch error:', err);
      }
    };

    fetchAll();
  }, []);

  const latestDoc = documents[0];

  const handleDownloadPdf = (doc) => {
    if (!doc) {
      showToast?.('Downloading National Counseling Policy (01.pdf)...');
      return;
    }
    const url = doc.file_path.startsWith('http') ? doc.file_path : `${API_BASE}${doc.file_path}`;
    const link = document.createElement('a');
    link.href = url;
    link.download = doc.file_name || 'document.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast?.(`Downloading ${doc.file_name}...`);
  };

  const values = [
    { icon: 'fa-handshake', si: 'එකමුතුකම', en: 'Unity', ta: 'ஒற்றுமை' },
    { icon: 'fa-heart-pulse', si: 'ආත්ම ශක්තිය', en: 'Self Esteem', ta: 'தன்னம்பிக்கை' },
    { icon: 'fa-scale-balanced', si: 'වගවීම', en: 'Accountability', ta: 'பொறுப்புக்கூறல்' },
    { icon: 'fa-shield-heart', si: 'විශ්වාසය', en: 'Trust', ta: 'நம்பிக்கை' },
    { icon: 'fa-compass', si: 'නිවැරදි දැක්ම', en: 'Realism', ta: 'சரியான நோக்கு' },
    { icon: 'fa-lock', si: 'රහස්‍යභාවය', en: 'Confidentiality', ta: 'இரகசியத்தன்மை' },
  ];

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

  const activeHero = HERO_SLIDES[currentSlide];

  return (
    <main id="home">
      {/* 5. HERO BANNER SLIDER (AUTO-CHANGING BACKGROUND + CONTROLS) */}
      <section className="relative overflow-hidden border-b border-gov-border min-h-[540px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url('${slide.img}')` }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-[#1f1608]/90 via-[#1f1608]/65 to-[#1f1608]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center w-full">
          <div className="lg:col-span-5 space-y-5 text-white">
            <span className="inline-block bg-gov-yellow text-gov-brown text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
              {activeHero.badge}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              {currentSlide === 0 ? t.heroHeadline : activeHero.title}
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {activeHero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 bg-white text-gov-brown hover:bg-gov-yellow text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition shadow"
              >
                <span>View Programs</span>
                <span className="w-6 h-6 rounded-full bg-gov-brown text-white flex items-center justify-center text-[10px]">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </a>
              <a
                href="#policy-pdf"
                className="inline-flex items-center gap-2 border border-white/70 text-white hover:bg-white/15 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition"
              >
                Discover More
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-gov-border/60">
            <div className="text-center mb-6">
              <p className="text-sm font-bold text-val-blue">අපේ පරමාදර්ශ</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-val-blue tracking-wide">OUR VALUES</h3>
              <p className="text-xs font-semibold text-val-blue/80">எமது முன்மாதிரிகள்</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {values.map((val, idx) => (
                <div key={idx} className="rounded-2xl border-2 border-val-blue/80 overflow-hidden bg-white text-center shadow-sm">
                  <div className="py-4 text-val-blue text-2xl">
                    <i className={`fa-solid ${val.icon}`} />
                  </div>
                  <div className="bg-val-blue text-white py-2 px-1 text-[11px] font-bold leading-tight">
                    <div>{val.si}</div>
                    <div>{val.en}</div>
                    <div className="text-[10px] font-normal">{val.ta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Up / Down Arrow Controls */}
        <div className="hidden md:flex flex-col gap-2.5 absolute right-5 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="w-10 h-10 rounded-full border border-white/60 bg-black/25 hover:bg-white hover:text-gov-brown text-white flex items-center justify-center transition backdrop-blur-sm"
          >
            <i className="fa-solid fa-arrow-up text-xs" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="w-10 h-10 rounded-full border border-white/60 bg-black/25 hover:bg-white hover:text-gov-brown text-white flex items-center justify-center transition backdrop-blur-sm"
          >
            <i className="fa-solid fa-arrow-down text-xs" />
          </button>
        </div>

        {/* Bottom Center Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-7 bg-gov-yellow'
                  : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 6. LATEST NEWS STRIP & PDF POLICY PREVIEW */}
      <section id="latest-news" className="bg-gov-beige pb-12">
        <div className="bg-gov-yellow border-b border-gov-border">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            <span className="bg-gov-brown text-white text-xs font-bold px-5 py-2.5 shrink-0">
              {t.latestNews}
            </span>
            <p className="text-xs sm:text-sm font-medium text-gov-text truncate pr-4">
              {newsList.length > 0
                ? `${newsList[0].title_en} — ${newsList[0].content_en}`
                : 'Island-wide Mental Health & Family Resilience Clinics now open across all 25 District Secretariats • Call 1920 / 1926 for free support.'}
            </p>
          </div>
        </div>

        <div id="policy-pdf" className="max-w-5xl mx-auto px-4 sm:px-6 pt-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gov-brown leading-snug">
            For a compassionate and confidential counseling platform
          </h2>
          <p className="text-lg sm:text-xl font-medium text-gov-olive mt-1 mb-6">
            රහස්‍යභාවය සුරකින මනෝවිද්‍යාත්මක උපදේශන සේවයක් උදෙසා
          </p>

          <div className="rounded-lg overflow-hidden shadow-lg border border-gov-border bg-[#323639]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#2A2D30] text-slate-200 text-xs">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-bars" />
                <span className="font-mono font-semibold">{latestDoc ? latestDoc.file_name : '01.pdf'}</span>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                <span className="bg-black/40 px-2 py-0.5 rounded">1 / 18</span>
                <span>100%</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleDownloadPdf(latestDoc)}
                  className="hover:text-gov-yellow transition"
                  title="Download PDF"
                >
                  <i className="fa-solid fa-download" />
                </button>
                <button
                  onClick={() => window.print()}
                  className="hover:text-gov-yellow transition"
                  title="Print"
                >
                  <i className="fa-solid fa-print" />
                </button>
              </div>
            </div>
            <div className="bg-[#525659] p-6 sm:p-10 flex justify-center">
              <div className="bg-white w-full max-w-md aspect-[3/4] sm:aspect-[4/3] shadow-2xl border-8 border-gov-cream p-6 flex flex-col items-center justify-center text-center">
                <img
                  src="/sl-emblem.png"
                  alt="State Emblem"
                  className="h-14 w-auto mb-3"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Emblem_of_Sri_Lanka.svg/120px-Emblem_of_Sri_Lanka.svg.png';
                  }}
                />
                <p className="text-[10px] font-bold uppercase tracking-widest text-gov-olive">Counseling Division</p>
                <h3 className="text-lg font-extrabold text-gov-brown mt-2 leading-tight">
                  {latestDoc ? latestDoc.title : 'National Counseling Policy & Code of Ethics Handbook'}
                </h3>
                <p className="text-xs text-slate-600 mt-2">
                  Ministry of Rural Development, Social Security and Community Empowerment
                </p>
                <div className="mt-6 flex gap-2">
                  <button
                    onClick={() => handleDownloadPdf(latestDoc)}
                    className="bg-gov-brown hover:bg-gov-brown-dark text-white text-xs font-bold px-4 py-2 rounded transition"
                  >
                    {latestDoc ? `Download Full PDF (${latestDoc.file_size || 'PDF'})` : 'Download Full PDF'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TWO-COLUMN FEATURED PROGRAMS / POSTERS ROW */}
      <section id="programs" className="bg-gov-sand py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {programs.slice(0, 2).map((prog, idx) => {
            const isBlue = idx % 2 === 1;
            const imgSrc = prog.image_url
              ? prog.image_url.startsWith('http')
                ? prog.image_url
                : `${API_BASE}${prog.image_url}`
              : isBlue
              ? 'https://placehold.co/800x400/0F5298/FFFFFF?text=Awareness+Campaign'
              : 'https://placehold.co/800x400/6E4B0B/FFFFFF?text=Family+Empowerment';

            return (
              <div key={prog.id || idx} className="bg-gov-ivory rounded-xl overflow-hidden border border-gov-border shadow-md">
                <div className={`relative h-64 ${isBlue ? 'bg-val-blue' : 'bg-gov-brown'}`}>
                  <img
                    src={imgSrc}
                    alt={prog.title_en}
                    className="w-full h-full object-cover opacity-90"
                    onError={(e) => {
                      e.currentTarget.src = isBlue
                        ? 'https://placehold.co/800x400/0F5298/FFFFFF?text=Awareness+Campaign'
                        : 'https://placehold.co/800x400/6E4B0B/FFFFFF?text=Family+Empowerment';
                    }}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${
                      isBlue ? 'from-val-blue/95 via-val-blue/40' : 'from-gov-brown/95 via-gov-brown/40'
                    } to-transparent flex flex-col justify-end p-6 text-white`}
                  >
                    <span className="text-xs font-bold text-gov-yellow uppercase">{prog.badge}</span>
                    <h3 className="text-xl font-extrabold mt-1">{prog.title_en}</h3>
                    {prog.subtitle_si && <p className="text-xs text-white/90 mt-1">{prog.subtitle_si}</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. LEADING REPRESENTATIVES */}
      <section id="leaders" className="bg-gov-beige py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold text-gov-brown">Leading Representatives For</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-text mt-1">
            Counseling &amp; Community Empowerment
          </h2>
          <div className="w-20 h-1 bg-gov-brown mx-auto mt-3 mb-10 rounded-full" />

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {leaders.map((person, idx) => (
              <div key={person.id || idx} className="bg-white p-2.5 rounded-lg shadow-md border border-gov-border/60">
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-full h-60 object-cover object-top rounded"
                  onError={(e) => {
                    e.currentTarget.src = person.fallback;
                  }}
                />
                <div className="pt-3 pb-1">
                  <h3 className="font-bold text-sm text-gov-brown">{person.name}</h3>
                  <p className="text-xs text-slate-600">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. THREE CORE PILLAR CARDS OVER SCENIC SUNRISE BANNER */}
      <section
        id="pillars"
        className="relative py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,75,11,0.35), rgba(58,43,18,0.45)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="bg-gov-yellow/95 border-2 border-gov-brown rounded-xl p-6 text-center shadow-xl">
              <h3 className="text-lg font-extrabold text-gov-brown mb-2">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-gov-text leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. PHOTO GALLERY / EVENTS STRIP (INFINITE SCROLLING MARQUEE) */}
      <section className="bg-gov-sand py-14 overflow-hidden">
        <style>{`
          @keyframes gallery-marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-gallery-marquee {
            display: flex;
            width: max-content;
            animation: gallery-marquee 22s linear infinite;
          }
          .animate-gallery-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown leading-snug">
              Photos Featuring The Latest Events
              <br />
              From The Ministry And Affiliated Institutions
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md border border-gov-border/60 overflow-hidden">
            <div className="animate-gallery-marquee gap-5">
              {[...gallery, ...gallery].map((item, idx) => (
                <div
                  key={idx}
                  className="w-72 sm:w-80 md:w-96 h-52 sm:h-60 shrink-0 rounded-xl overflow-hidden shadow-sm border border-gov-border/40"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = item.fallback;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. VIDEO & MEDIA GRID (YOUTUBE POPUP MODAL) */}
      <section className="bg-gov-beige py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {videos.map((vid, idx) => (
            <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gov-border/60">
              <div className="relative h-36 bg-gov-brown">
                <img src={vid.img} alt={vid.category} className="w-full h-full object-cover opacity-80" />
                <button
                  onClick={() => setActiveVideo(vid)}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <span className="w-11 h-11 rounded-full bg-white/90 text-gov-brown group-hover:scale-110 transition flex items-center justify-center shadow-lg">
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

        {/* Video Popup Modal */}
        {activeVideo && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="bg-white rounded-2xl overflow-hidden w-full max-w-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 bg-gov-brown text-white">
                <h4 className="font-bold text-sm truncate pr-4">{activeVideo.title}</h4>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-xs"
                  aria-label="Close video"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 12. INTERNAL AFFAIRS UNIT & QR CODE SECTION */}
      <section className="bg-gov-sand py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gov-cream rounded-2xl p-6 sm:p-8 border border-gov-border shadow-md">
            <h3 className="text-center text-sm sm:text-base font-bold text-gov-brown mb-6">
              Please scan the QR code provided below to lodge your confidential inquiry or complaint with the Internal Affairs Unit
            </h3>
            <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
              <div className="bg-white rounded-xl border border-gov-brown overflow-hidden shadow-sm flex flex-col">
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="w-32 h-32 rounded-full bg-gov-yellow border-4 border-gov-brown flex items-center justify-center text-gov-brown text-5xl">
                    <i className="fa-solid fa-shield-halved" />
                  </div>
                </div>
                <div className="bg-gov-yellow text-gov-brown text-center text-xs font-extrabold py-2.5 border-t border-gov-brown">
                  INTERNAL AFFAIRS UNIT
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gov-brown overflow-hidden shadow-sm flex flex-col">
                <div className="flex-1 flex items-center justify-center p-6">
                  <svg viewBox="0 0 120 120" className="w-32 h-32" xmlns="http://www.w3.org/2000/svg" aria-label="QR Code">
                    <rect width="120" height="120" fill="#ffffff" />
                    <rect x="10" y="10" width="32" height="32" fill="none" stroke="#3A2B12" strokeWidth="6" />
                    <rect x="19" y="19" width="14" height="14" fill="#3A2B12" />
                    <rect x="78" y="10" width="32" height="32" fill="none" stroke="#3A2B12" strokeWidth="6" />
                    <rect x="87" y="19" width="14" height="14" fill="#3A2B12" />
                    <rect x="10" y="78" width="32" height="32" fill="none" stroke="#3A2B12" strokeWidth="6" />
                    <rect x="19" y="87" width="14" height="14" fill="#3A2B12" />
                    <rect x="52" y="14" width="8" height="8" fill="#3A2B12" />
                    <rect x="52" y="28" width="8" height="16" fill="#3A2B12" />
                    <rect x="64" y="22" width="6" height="6" fill="#3A2B12" />
                    <rect x="14" y="52" width="16" height="8" fill="#3A2B12" />
                    <rect x="38" y="52" width="22" height="16" fill="#6E4B0B" />
                    <rect x="68" y="52" width="12" height="8" fill="#3A2B12" />
                    <rect x="88" y="52" width="22" height="8" fill="#3A2B12" />
                    <rect x="52" y="76" width="10" height="18" fill="#3A2B12" />
                    <rect x="70" y="76" width="18" height="10" fill="#3A2B12" />
                    <rect x="94" y="76" width="16" height="16" fill="#3A2B12" />
                    <rect x="70" y="96" width="20" height="14" fill="#3A2B12" />
                  </svg>
                </div>
                <div className="bg-gov-yellow text-gov-brown text-center text-xs font-extrabold py-2.5 border-t border-gov-brown">
                  PLEASE SCAN THE QR CODE
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. INTERACTIVE FAQS ACCORDION */}
      <section id="faqs" className="bg-gov-beige py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown text-center mb-8">FAQs</h2>
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.id || idx} className={`faq-item bg-white rounded-lg border border-gov-border/60 shadow-sm ${isOpen ? 'open' : ''}`}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-gov-brown"
                  >
                    <span>{item.q}</span>
                    <i className="faq-chevron fa-solid fa-chevron-right text-xs transition-transform" />
                  </button>
                  <div className="faq-answer px-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <p className="pb-4">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}