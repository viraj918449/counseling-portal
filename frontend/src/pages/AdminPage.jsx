import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:5000/api';
const SERVER_BASE = 'http://localhost:5000';

export default function AdminPage({ showToast }) {
  // Security / Auth states
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('admin_auth') === 'true'
  );
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('news');

  // Data states
  const [news, setNews] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [leaders, setLeaders] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [videos, setVideos] = useState([]);

  // News form states (with up to 5 images + 1 Word doc)
  const [newsForm, setNewsForm] = useState({ title_en: '', content_en: '' });
  const [newsImages, setNewsImages] = useState([]);
  const [newsWordDoc, setNewsWordDoc] = useState(null);
  const [isPublishingNews, setIsPublishingNews] = useState(false);

  // FAQs form state
  const [faqForm, setFaqForm] = useState({ question_en: '', answer_en: '' });

  // Programs form states (with file upload)
  const [progForm, setProgForm] = useState({
    badge: '2026 National Initiative',
    title_en: '',
    subtitle_si: '',
  });
  const [progFile, setProgFile] = useState(null);

  // Leaders form states (with file upload)
  const [leaderForm, setLeaderForm] = useState({
    name: '',
    role: '',
  });
  const [leaderFile, setLeaderFile] = useState(null);

  // Documents form states (PDF upload)
  const [docTitle, setDocTitle] = useState('');
  const [docFile, setDocFile] = useState(null);

  // Gallery & Video form states
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryFile, setGalleryFile] = useState(null);
  const [videoForm, setVideoForm] = useState({
    category: 'Counseling',
    title: '',
    youtube_url: '',
  });

  const getAuthHeaders = () => {
    const token = sessionStorage.getItem('admin_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });

      if (res.ok) {
        const data = await res.json();
        sessionStorage.setItem('admin_auth', 'true');
        if (data.token) {
          sessionStorage.setItem('admin_token', data.token);
        }
        setIsAuthenticated(true);
        setLoginForm({ username: '', password: '' });
        showToast?.('Logged in successfully!');
      } else {
        const errData = await res.json().catch(() => ({}));
        setLoginError(errData.error || 'Invalid username or password');
      }
    } catch (err) {
      setLoginError('Could not connect to backend server. Make sure it is running.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    sessionStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    showToast?.('Logged out successfully');
  };

  const loadAll = async () => {
    try {
      const [n, f, p, l, d, g, v] = await Promise.all([
        fetch(`${API_BASE}/news`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/faqs`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/programs`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/leaders`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/documents`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/gallery`).then((r) => (r.ok ? r.json() : [])),
        fetch(`${API_BASE}/videos`).then((r) => (r.ok ? r.json() : [])),
      ]);
      if (Array.isArray(n)) setNews(n);
      if (Array.isArray(f)) setFaqs(f);
      if (Array.isArray(p)) setPrograms(p);
      if (Array.isArray(l)) setLeaders(l);
      if (Array.isArray(d)) setDocuments(d);
      if (Array.isArray(g)) setGallery(g);
      if (Array.isArray(v)) setVideos(v);
    } catch (err) {
      console.error('Failed to load admin data:', err);
      showToast?.('Could not connect to backend server');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAll();
    }
  }, [isAuthenticated]);

  const handleJsonSubmit = async (endpoint, payload, resetFn, label) => {
    try {
      const res = await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Request failed');
      }
      resetFn();
      loadAll();
      showToast?.(`${label} added successfully!`);
    } catch (err) {
      showToast?.(`Error adding ${label.toLowerCase()}: ${err.message}`);
    }
  };

  const handleDelete = async (endpoint, id, label) => {
    if (!window.confirm(`Delete this ${label}?`)) return;
    try {
      const res = await fetch(`${API_BASE}/${endpoint}/${id}`, {
        method: 'DELETE',
        headers: { ...getAuthHeaders() },
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Delete failed');
      }
      loadAll();
      showToast?.(`${label} deleted`);
    } catch (err) {
      showToast?.(`Error deleting ${label}: ${err.message}`);
    }
  };

  const handleNewsUpload = async (e) => {
    e.preventDefault();
    if (newsImages.length > 5) {
      showToast?.('You can upload a maximum of 5 images');
      return;
    }

    const formData = new FormData();
    formData.append('title_en', newsForm.title_en.trim());
    formData.append('content_en', newsForm.content_en.trim());

    newsImages.forEach((file) => {
      formData.append('images', file);
    });

    if (newsWordDoc) {
      formData.append('word_doc', newsWordDoc);
    }

    setIsPublishingNews(true);
    try {
      const res = await fetch(`${API_BASE}/news`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error (${res.status})`);
      }

      setNewsForm({ title_en: '', content_en: '' });
      setNewsImages([]);
      setNewsWordDoc(null);
      e.target.reset();
      await loadAll();
      showToast?.('News published successfully!');
    } catch (err) {
      console.error('News upload error:', err);
      showToast?.(`Error publishing news: ${err.message}`);
    } finally {
      setIsPublishingNews(false);
    }
  };

  const handleProgramUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('badge', progForm.badge);
    formData.append('title_en', progForm.title_en);
    formData.append('subtitle_si', progForm.subtitle_si);
    if (progFile) formData.append('image', progFile);

    try {
      const res = await fetch(`${API_BASE}/programs`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Upload failed');
      }
      setProgForm({
        badge: '2026 National Initiative',
        title_en: '',
        subtitle_si: '',
      });
      setProgFile(null);
      e.target.reset();
      loadAll();
      showToast?.('Program added successfully!');
    } catch (err) {
      showToast?.(`Error adding program: ${err.message}`);
    }
  };

  const handleLeaderUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', leaderForm.name);
    formData.append('role', leaderForm.role);
    if (leaderFile) formData.append('image', leaderFile);

    try {
      const res = await fetch(`${API_BASE}/leaders`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Upload failed');
      }
      setLeaderForm({ name: '', role: '' });
      setLeaderFile(null);
      e.target.reset();
      loadAll();
      showToast?.('Leader added successfully!');
    } catch (err) {
      showToast?.(`Error adding leader: ${err.message}`);
    }
  };

  const handleDocUpload = async (e) => {
    e.preventDefault();
    if (!docFile) {
      showToast?.('Please select a PDF file');
      return;
    }
    const formData = new FormData();
    formData.append('title', docTitle || docFile.name);
    formData.append('file', docFile);
    try {
      const res = await fetch(`${API_BASE}/documents`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Upload failed');
      }
      setDocTitle('');
      setDocFile(null);
      e.target.reset();
      loadAll();
      showToast?.('PDF document uploaded!');
    } catch (err) {
      showToast?.(`Error uploading document: ${err.message}`);
    }
  };

  const handleGalleryUpload = async (e) => {
    e.preventDefault();
    if (!galleryFile) {
      showToast?.('Please select an image');
      return;
    }
    const formData = new FormData();
    formData.append('title', galleryTitle || 'Event Photo');
    formData.append('image', galleryFile);
    try {
      const res = await fetch(`${API_BASE}/gallery`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Upload failed');
      }
      setGalleryTitle('');
      setGalleryFile(null);
      e.target.reset();
      loadAll();
      showToast?.('Gallery photo uploaded!');
    } catch (err) {
      showToast?.(`Error uploading photo: ${err.message}`);
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-gov-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gov-brown/40 bg-white';
  const btnClass =
    'bg-gov-brown hover:bg-gov-brown-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg transition';

  // LOGIN SCREEN (when not authenticated)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gov-beige flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 border border-gov-border shadow-lg w-full max-w-md space-y-5">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-gov-yellow border-2 border-gov-brown flex items-center justify-center text-gov-brown text-xl mb-3">
              <i className="fa-solid fa-lock" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gov-olive">
              Counseling Division • CMS
            </span>
            <h1 className="text-2xl font-extrabold text-gov-brown mt-1">
              Admin Login
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter your administrator credentials to continue
            </p>
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-3 py-2 rounded-lg">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gov-brown mb-1">
                Username
              </label>
              <input
                type="text"
                required
                className={inputClass}
                placeholder="admin"
                value={loginForm.username}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, username: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gov-brown mb-1">
                Password
              </label>
              <input
                type="password"
                required
                className={inputClass}
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className={`${btnClass} w-full disabled:opacity-60`}
            >
              {isLoggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="text-center pt-2">
            <a href="/" className="text-xs text-gov-brown font-semibold hover:underline">
              ← Back to Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'news', label: 'Latest News', count: news.length },
    { key: 'faqs', label: 'FAQs', count: faqs.length },
    { key: 'programs', label: 'Programs', count: programs.length },
    { key: 'leaders', label: 'Leaders', count: leaders.length },
    { key: 'documents', label: 'Documents (PDF)', count: documents.length },
    { key: 'gallery', label: 'Gallery Photos', count: gallery.length },
    { key: 'videos', label: 'Videos (YouTube)', count: videos.length },
  ];

  return (
    <div className="min-h-screen bg-gov-beige py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 border border-gov-border shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gov-olive">
              Counseling Division • CMS
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gov-brown">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="text-xs font-bold bg-gov-yellow text-gov-brown px-4 py-2 rounded-lg hover:brightness-95 transition"
            >
              ← Back to Website
            </a>
            <button
              onClick={handleLogout}
              className="text-xs font-bold bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 border ${
                activeTab === tab.key
                  ? 'bg-gov-brown text-white border-gov-brown'
                  : 'bg-white text-gov-brown border-gov-border hover:bg-gov-cream'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  activeTab === tab.key
                    ? 'bg-gov-yellow text-gov-brown'
                    : 'bg-gov-beige text-gov-brown'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* NEWS TAB (UP TO 5 IMAGES + WORD DOC) */}
        {activeTab === 'news' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleNewsUpload}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add Latest News</h3>
              <input
                className={inputClass}
                placeholder="Headline *"
                required
                value={newsForm.title_en}
                onChange={(e) => setNewsForm({ ...newsForm, title_en: e.target.value })}
              />
              <textarea
                rows="3"
                className={inputClass}
                placeholder="Summary / Content *"
                required
                value={newsForm.content_en}
                onChange={(e) => setNewsForm({ ...newsForm, content_en: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-gov-brown mb-1">
                  News Images (Max 5)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    if (files.length > 5) {
                      showToast?.('Maximum 5 images allowed');
                      e.target.value = '';
                      setNewsImages([]);
                      return;
                    }
                    setNewsImages(files);
                  }}
                />
                {newsImages.length > 0 && (
                  <p className="text-[11px] text-gov-olive mt-1">
                    {newsImages.length} image(s) selected
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gov-brown mb-1">
                  Word Document (.doc / .docx) — Optional
                </label>
                <input
                  type="file"
                  accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => setNewsWordDoc(e.target.files?.[0] || null)}
                />
              </div>
              <button
                type="submit"
                disabled={isPublishingNews}
                className={`${btnClass} disabled:opacity-60`}
              >
                {isPublishingNews ? 'Publishing...' : 'Publish News'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {news.map((item) => {
                const imgs = Array.isArray(item.images) ? item.images : [];
                return (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-xl border border-gov-border space-y-2"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-bold text-sm text-gov-brown">{item.title_en}</h4>
                        <p className="text-xs text-slate-600 mt-1">{item.content_en}</p>
                      </div>
                      <button
                        onClick={() => handleDelete('news', item.id, 'news item')}
                        className="text-red-600 text-xs font-bold hover:underline shrink-0"
                      >
                        Delete
                      </button>
                    </div>

                    {imgs.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {imgs.map((url, idx) => (
                          <img
                            key={idx}
                            src={url.startsWith('http') ? url : `${SERVER_BASE}${url}`}
                            alt={`News ${idx + 1}`}
                            className="w-16 h-12 object-cover rounded border border-gov-border"
                          />
                        ))}
                      </div>
                    )}

                    {item.word_doc_url && (
                      <a
                        href={
                          item.word_doc_url.startsWith('http')
                            ? item.word_doc_url
                            : `${SERVER_BASE}${item.word_doc_url}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline pt-1"
                      >
                        <i className="fa-solid fa-file-word" />
                        <span>{item.word_doc_name || 'Download Word Document'}</span>
                      </a>
                    )}
                  </div>
                );
              })}
              {news.length === 0 && <p className="text-sm text-slate-500">No news items yet.</p>}
            </div>
          </div>
        )}

        {/* FAQS TAB */}
        {activeTab === 'faqs' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJsonSubmit(
                  'faqs',
                  faqForm,
                  () => setFaqForm({ question_en: '', answer_en: '' }),
                  'FAQ'
                );
              }}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add FAQ</h3>
              <input
                className={inputClass}
                placeholder="Question *"
                required
                value={faqForm.question_en}
                onChange={(e) => setFaqForm({ ...faqForm, question_en: e.target.value })}
              />
              <textarea
                rows="3"
                className={inputClass}
                placeholder="Answer *"
                required
                value={faqForm.answer_en}
                onChange={(e) => setFaqForm({ ...faqForm, answer_en: e.target.value })}
              />
              <button type="submit" className={btnClass}>
                Add FAQ
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-start gap-4"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gov-brown">{item.question_en}</h4>
                    <p className="text-xs text-slate-600 mt-1">{item.answer_en}</p>
                  </div>
                  <button
                    onClick={() => handleDelete('faqs', item.id, 'FAQ')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {faqs.length === 0 && <p className="text-sm text-slate-500">No FAQs added yet.</p>}
            </div>
          </div>
        )}

        {/* PROGRAMS TAB (FILE UPLOAD) */}
        {activeTab === 'programs' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleProgramUpload}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add Featured Program</h3>
              <input
                className={inputClass}
                placeholder="Badge (e.g. Public Awareness)"
                value={progForm.badge}
                onChange={(e) => setProgForm({ ...progForm, badge: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Title (English) *"
                required
                value={progForm.title_en}
                onChange={(e) => setProgForm({ ...progForm, title_en: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Subtitle (Sinhala / English)"
                value={progForm.subtitle_si}
                onChange={(e) => setProgForm({ ...progForm, subtitle_si: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-gov-brown mb-1">
                  Program Image (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => setProgFile(e.target.files?.[0] || null)}
                />
              </div>
              <button type="submit" className={btnClass}>
                Add Program
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {programs.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-3">
                    {item.image_url && (
                      <img
                        src={
                          item.image_url.startsWith('http')
                            ? item.image_url
                            : `${SERVER_BASE}${item.image_url}`
                        }
                        alt={item.title_en}
                        className="w-16 h-12 object-cover rounded border border-gov-border shrink-0"
                      />
                    )}
                    <div>
                      <span className="text-[10px] font-bold bg-gov-yellow text-gov-brown px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                      <h4 className="font-bold text-sm text-gov-brown mt-1">{item.title_en}</h4>
                      {item.subtitle_si && (
                        <p className="text-xs text-slate-600 mt-0.5">{item.subtitle_si}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete('programs', item.id, 'program')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {programs.length === 0 && (
                <p className="text-sm text-slate-500">No programs added yet.</p>
              )}
            </div>
          </div>
        )}

        {/* LEADERS TAB (FILE UPLOAD) */}
        {activeTab === 'leaders' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleLeaderUpload}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add Representative</h3>
              <input
                className={inputClass}
                placeholder="Name / Title *"
                required
                value={leaderForm.name}
                onChange={(e) => setLeaderForm({ ...leaderForm, name: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Role / Division *"
                required
                value={leaderForm.role}
                onChange={(e) => setLeaderForm({ ...leaderForm, role: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-gov-brown mb-1">
                  Leader Photo (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => setLeaderFile(e.target.files?.[0] || null)}
                />
              </div>
              <button type="submit" className={btnClass}>
                Add Leader
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {leaders.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-3">
                    {item.image_url && (
                      <img
                        src={
                          item.image_url.startsWith('http')
                            ? item.image_url
                            : `${SERVER_BASE}${item.image_url}`
                        }
                        alt={item.name}
                        className="w-12 h-12 object-cover object-top rounded-full border border-gov-border shrink-0"
                      />
                    )}
                    <div>
                      <h4 className="font-bold text-sm text-gov-brown">{item.name}</h4>
                      <p className="text-xs text-slate-600">{item.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete('leaders', item.id, 'leader')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {leaders.length === 0 && (
                <p className="text-sm text-slate-500">No leaders added yet.</p>
              )}
            </div>
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleDocUpload}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Upload PDF Document</h3>
              <input
                className={inputClass}
                placeholder="Document Title *"
                required
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
              />
              <input
                type="file"
                accept="application/pdf"
                required
                className="w-full text-xs text-slate-700"
                onChange={(e) => setDocFile(e.target.files?.[0] || null)}
              />
              <button type="submit" className={btnClass}>
                Upload PDF
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-center gap-4"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gov-brown">{doc.title}</h4>
                    <p className="text-xs text-slate-600 font-mono">
                      {doc.file_name} {doc.file_size ? `(${doc.file_size})` : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete('documents', doc.id, 'document')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {documents.length === 0 && (
                <p className="text-sm text-slate-500">No documents uploaded yet.</p>
              )}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === 'gallery' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleGalleryUpload}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Upload Gallery Photo</h3>
              <input
                className={inputClass}
                placeholder="Caption / Title (optional)"
                value={galleryTitle}
                onChange={(e) => setGalleryTitle(e.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                required
                className="w-full text-xs text-slate-700"
                onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
              />
              <button type="submit" className={btnClass}>
                Upload Photo
              </button>
            </form>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-3 rounded-xl border border-gov-border flex flex-col gap-2"
                >
                  <img
                    src={
                      item.image_url && item.image_url.startsWith('http')
                        ? item.image_url
                        : `${SERVER_BASE}${item.image_url}`
                    }
                    alt={item.title || 'Event Photo'}
                    className="w-full h-36 object-cover rounded-lg"
                  />
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs font-semibold text-gov-brown truncate">
                      {item.title || 'Event Photo'}
                    </span>
                    <button
                      onClick={() => handleDelete('gallery', item.id, 'photo')}
                      className="text-red-600 text-xs font-bold hover:underline shrink-0"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {gallery.length === 0 && (
                <p className="text-sm text-slate-500">No gallery photos uploaded yet.</p>
              )}
            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJsonSubmit(
                  'videos',
                  videoForm,
                  () =>
                    setVideoForm({
                      category: 'Counseling',
                      title: '',
                      youtube_url: '',
                    }),
                  'Video'
                );
              }}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add YouTube Video</h3>
              <input
                className={inputClass}
                placeholder="Category (e.g. Counseling, Family Support)"
                value={videoForm.category}
                onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Video Title *"
                required
                value={videoForm.title}
                onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="YouTube URL or Video ID *"
                required
                value={videoForm.youtube_url}
                onChange={(e) => setVideoForm({ ...videoForm, youtube_url: e.target.value })}
              />
              <button type="submit" className={btnClass}>
                Add Video
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {videos.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        item.thumbnail_url ||
                        `https://img.youtube.com/vi/${item.youtube_id}/hqdefault.jpg`
                      }
                      alt={item.title}
                      className="w-20 h-14 object-cover rounded border border-gov-border shrink-0"
                    />
                    <div>
                      <span className="text-[10px] font-bold bg-gov-yellow text-gov-brown px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-sm text-gov-brown mt-1">{item.title}</h4>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete('videos', item.id, 'video')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {videos.length === 0 && (
                <p className="text-sm text-slate-500">No videos added yet.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}