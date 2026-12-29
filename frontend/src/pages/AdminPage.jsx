import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

export default function AdminPage({ showToast }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('admin_auth') === 'true'
  );
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('news');

  // Lists from PostgreSQL
  const [news, setNews] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [leaders, setLeaders] = useState([]);
  const [documents, setDocuments] = useState([]);

  // Forms
  const [newsForm, setNewsForm] = useState({
    title_en: '',
    title_si: '',
    title_ta: '',
    content_en: '',
    category: 'Announcement',
  });
  const [faqForm, setFaqForm] = useState({
    question_en: '',
    answer_en: '',
    display_order: 0,
  });
  const [programForm, setProgramForm] = useState({
    badge: '2026 Initiative',
    title_en: '',
    subtitle_si: '',
  });
  const [programFile, setProgramFile] = useState(null);

  const [leaderForm, setLeaderForm] = useState({
    name: '',
    role: '',
    display_order: 0,
  });
  const [leaderFile, setLeaderFile] = useState(null);

  const [docTitle, setDocTitle] = useState('');
  const [docFile, setDocFile] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setLoginError(data.message || 'Invalid username or password');
        return;
      }
      localStorage.setItem('admin_auth', 'true');
      setIsAuthenticated(true);
      showToast?.('Logged in successfully!');
    } catch (err) {
      setLoginError('Cannot connect to server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    setIsAuthenticated(false);
    setLoginForm({ username: '', password: '' });
    showToast?.('Logged out');
  };

  const loadAll = async () => {
    try {
      const [n, f, p, l, d] = await Promise.all([
        fetch(`${API_BASE}/news`).then((r) => r.json()),
        fetch(`${API_BASE}/faqs`).then((r) => r.json()),
        fetch(`${API_BASE}/programs`).then((r) => r.json()),
        fetch(`${API_BASE}/leaders`).then((r) => r.json()),
        fetch(`${API_BASE}/documents`).then((r) => r.json()),
      ]);
      if (Array.isArray(n)) setNews(n);
      if (Array.isArray(f)) setFaqs(f);
      if (Array.isArray(p)) setPrograms(p);
      if (Array.isArray(l)) setLeaders(l);
      if (Array.isArray(d)) setDocuments(d);
    } catch (err) {
      console.error('Error loading admin data:', err);
      showToast?.('Failed to connect to backend server');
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      resetFn();
      loadAll();
      showToast?.(`${label} added successfully!`);
    } catch (err) {
      showToast?.(`Error adding ${label}`);
    }
  };

  const handleProgramSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('badge', programForm.badge);
    formData.append('title_en', programForm.title_en);
    formData.append('subtitle_si', programForm.subtitle_si);
    if (programFile) {
      formData.append('image', programFile);
    }

    try {
      const res = await fetch(`${API_BASE}/programs`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      setProgramForm({ badge: '2026 Initiative', title_en: '', subtitle_si: '' });
      setProgramFile(null);
      e.target.reset();
      loadAll();
      showToast?.('Program added successfully!');
    } catch (err) {
      showToast?.('Error adding Program');
    }
  };

  const handleLeaderSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', leaderForm.name);
    formData.append('role', leaderForm.role);
    formData.append('display_order', leaderForm.display_order);
    if (leaderFile) {
      formData.append('image', leaderFile);
    }

    try {
      const res = await fetch(`${API_BASE}/leaders`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      setLeaderForm({ name: '', role: '', display_order: 0 });
      setLeaderFile(null);
      e.target.reset();
      loadAll();
      showToast?.('Leader added successfully!');
    } catch (err) {
      showToast?.('Error adding Leader');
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
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      setDocTitle('');
      setDocFile(null);
      e.target.reset();
      loadAll();
      showToast?.('PDF uploaded successfully!');
    } catch (err) {
      showToast?.('Error uploading PDF');
    }
  };

  const handleDelete = async (endpoint, id, label) => {
    if (!window.confirm(`Delete this ${label}?`)) return;
    try {
      const res = await fetch(`${API_BASE}/${endpoint}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      loadAll();
      showToast?.(`${label} deleted`);
    } catch (err) {
      showToast?.(`Error deleting ${label}`);
    }
  };

  const inputClass =
    'w-full border border-gov-border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gov-brown';
  const btnClass =
    'bg-gov-brown hover:bg-gov-brown-dark text-white text-sm font-bold px-5 py-2 rounded-lg transition';

  // Login Screen
  if (!isAuthenticated) {
    return (
      <section className="bg-gov-beige py-16 min-h-[75vh] flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-xl border border-gov-border shadow-md w-full max-w-sm space-y-4"
        >
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-gov-brown">Admin Login</h2>
            <p className="text-xs text-slate-600 mt-1">
              Sign in to manage Counseling Division portal content.
            </p>
          </div>

          {loginError && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2 text-center">
              {loginError}
            </p>
          )}

          <input
            className={inputClass}
            placeholder="Username"
            required
            value={loginForm.username}
            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
          />
          <input
            type="password"
            className={inputClass}
            placeholder="Password"
            required
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
          />
          <button type="submit" className={`w-full py-2.5 ${btnClass}`}>
            Login
          </button>
        </form>
      </section>
    );
  }

  const tabs = [
    { key: 'news', label: 'News', count: news.length },
    { key: 'faqs', label: 'FAQs', count: faqs.length },
    { key: 'programs', label: 'Programs', count: programs.length },
    { key: 'leaders', label: 'Leaders', count: leaders.length },
    { key: 'documents', label: 'Documents (PDF)', count: documents.length },
  ];

  return (
    <section className="bg-gov-beige py-10 min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-gov-border pb-3 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-brown">
              Admin Dashboard
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Manage News, FAQs, Programs, Leaders, and PDF Documents stored in PostgreSQL.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-bold text-red-600 border border-red-300 px-3 py-1.5 rounded-lg hover:bg-red-50 transition shrink-0"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-xs font-bold border transition ${
                activeTab === tab.key
                  ? 'bg-gov-brown text-white border-gov-brown'
                  : 'bg-white text-gov-brown border-gov-border hover:bg-gov-cream'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* NEWS TAB */}
        {activeTab === 'news' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJsonSubmit(
                  'news',
                  newsForm,
                  () =>
                    setNewsForm({
                      title_en: '',
                      title_si: '',
                      title_ta: '',
                      content_en: '',
                      category: 'Announcement',
                    }),
                  'News'
                );
              }}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add News / Announcement</h3>
              <input
                className={inputClass}
                placeholder="Title (English) *"
                required
                value={newsForm.title_en}
                onChange={(e) => setNewsForm({ ...newsForm, title_en: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Title (Sinhala - optional)"
                value={newsForm.title_si}
                onChange={(e) => setNewsForm({ ...newsForm, title_si: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Title (Tamil - optional)"
                value={newsForm.title_ta}
                onChange={(e) => setNewsForm({ ...newsForm, title_ta: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Category (e.g. Announcement)"
                value={newsForm.category}
                onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
              />
              <textarea
                rows="3"
                className={inputClass}
                placeholder="Content *"
                required
                value={newsForm.content_en}
                onChange={(e) => setNewsForm({ ...newsForm, content_en: e.target.value })}
              />
              <button type="submit" className={btnClass}>
                Add News
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-start gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold bg-gov-yellow text-gov-brown px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-sm text-gov-brown mt-1">{item.title_en}</h4>
                    <p className="text-xs text-slate-600 mt-1">{item.content_en}</p>
                  </div>
                  <button
                    onClick={() => handleDelete('news', item.id, 'news')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {news.length === 0 && <p className="text-sm text-slate-500">No news added yet.</p>}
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
                  () => setFaqForm({ question_en: '', answer_en: '', display_order: 0 }),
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
              <input
                type="number"
                className={inputClass}
                placeholder="Display Order"
                value={faqForm.display_order}
                onChange={(e) =>
                  setFaqForm({ ...faqForm, display_order: Number(e.target.value) })
                }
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

        {/* PROGRAMS TAB (Image Upload) */}
        {activeTab === 'programs' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleProgramSubmit}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add Program</h3>
              <input
                className={inputClass}
                placeholder="Badge (e.g. 2026 Initiative)"
                value={programForm.badge}
                onChange={(e) => setProgramForm({ ...programForm, badge: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Title (English) *"
                required
                value={programForm.title_en}
                onChange={(e) => setProgramForm({ ...programForm, title_en: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Subtitle (Sinhala - optional)"
                value={programForm.subtitle_si}
                onChange={(e) => setProgramForm({ ...programForm, subtitle_si: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Upload Program Image (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => setProgramFile(e.target.files?.[0] || null)}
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
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-start gap-4"
                >
                  <div className="flex items-start gap-3">
                    {item.image_url && (
                      <img
                        src={`http://localhost:5000${item.image_url}`}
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
                        <p className="text-xs text-slate-600 mt-1">{item.subtitle_si}</p>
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

        {/* LEADERS TAB (Image Upload) */}
        {activeTab === 'leaders' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleLeaderSubmit}
              className="lg:col-span-5 bg-white p-5 rounded-xl border border-gov-border shadow-sm space-y-3"
            >
              <h3 className="font-bold text-gov-brown">Add Leader</h3>
              <input
                className={inputClass}
                placeholder="Name *"
                required
                value={leaderForm.name}
                onChange={(e) => setLeaderForm({ ...leaderForm, name: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Role / Designation *"
                required
                value={leaderForm.role}
                onChange={(e) => setLeaderForm({ ...leaderForm, role: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Upload Leader Photo (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full text-xs text-slate-700"
                  onChange={(e) => setLeaderFile(e.target.files?.[0] || null)}
                />
              </div>
              <input
                type="number"
                className={inputClass}
                placeholder="Display Order"
                value={leaderForm.display_order}
                onChange={(e) =>
                  setLeaderForm({ ...leaderForm, display_order: Number(e.target.value) })
                }
              />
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
                        src={`http://localhost:5000${item.image_url}`}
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
                accept=".pdf"
                required
                className="w-full text-xs text-slate-700"
                onChange={(e) => setDocFile(e.target.files?.[0] || null)}
              />
              <button type="submit" className={btnClass}>
                Upload PDF
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {documents.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gov-border flex justify-between items-center gap-4"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gov-brown">{item.title}</h4>
                    <p className="text-xs text-slate-500 font-mono">
                      {item.file_name} • {item.file_size}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete('documents', item.id, 'document')}
                    className="text-red-600 text-xs font-bold hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
              {documents.length === 0 && (
                <p className="text-sm text-slate-500">No PDFs uploaded yet.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}