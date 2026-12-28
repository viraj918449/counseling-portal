import { useEffect, useState } from 'react';
import { getDocuments } from '../services/api';

const API_BASE = 'http://localhost:5000';

export default function DownloadPage({ showToast }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocuments()
      .then((data) => {
        setDocuments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading documents:', err);
        setLoading(false);
      });
  }, []);

  const handleDownload = (doc) => {
    const fileUrl = doc.file_path.startsWith('http')
      ? doc.file_path
      : `${API_BASE}${doc.file_path}`;

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = doc.file_name || 'document.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();

    showToast(`Downloading ${doc.file_name}...`);
  };

  // Database එකේ file එකක් තියෙනවා නම් පළවෙනි එක preview එකට ගන්නවා
  const featuredDoc = documents[0];

  return (
    <section className="bg-gov-beige py-12 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gov-brown leading-snug">
            For a compassionate and confidential counseling platform
          </h2>
          <p className="text-lg sm:text-xl font-medium text-gov-olive mt-1">
            රහස්‍යභාවය සුරකින මනෝවිද්‍යාත්මක උපදේශන සේවයක් උදෙසා
          </p>
        </div>

        {/* Dark Toolbar PDF Preview Card */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-gov-border bg-[#323639]">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#2A2D30] text-slate-200 text-xs">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-bars" />
              <span className="font-mono font-semibold">
                {featuredDoc ? featuredDoc.file_name : '01.pdf'}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <span className="bg-black/40 px-2 py-0.5 rounded">1 / 18</span>
              <span>100%</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  featuredDoc
                    ? handleDownload(featuredDoc)
                    : showToast('No PDF uploaded yet.')
                }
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
              <p className="text-[10px] font-bold uppercase tracking-widest text-gov-olive">
                Counseling Division
              </p>
              <h3 className="text-lg font-extrabold text-gov-brown mt-2 leading-tight">
                {featuredDoc
                  ? featuredDoc.title
                  : 'National Counseling Policy & Code of Ethics Handbook'}
              </h3>
              <p className="text-xs text-slate-600 mt-2">
                Ministry of Rural Development, Social Security and Community Empowerment
              </p>
              <div className="mt-6 flex gap-2">
                <button
                  onClick={() =>
                    featuredDoc
                      ? handleDownload(featuredDoc)
                      : showToast('No PDF uploaded yet.')
                  }
                  className="bg-gov-brown hover:bg-gov-brown-dark text-white text-xs font-bold px-4 py-2 rounded transition"
                >
                  {featuredDoc
                    ? `Download Full PDF (${featuredDoc.file_size || 'PDF'})`
                    : 'Download Full PDF'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All Uploaded Documents List (from PostgreSQL) */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-gov-brown border-b border-gov-border pb-2">
            All Policy Documents
          </h3>

          {loading && (
            <p className="text-sm text-gov-text/70">Loading documents...</p>
          )}

          {!loading && documents.length === 0 && (
            <p className="text-sm text-gov-text/70">
              No documents uploaded to the database yet.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border border-gov-border rounded-lg p-4 flex items-center justify-between gap-4 shadow-sm"
              >
                <div className="min-w-0">
                  <p className="font-bold text-sm text-gov-brown truncate">
                    {doc.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 font-mono">
                    {doc.file_name} • {doc.file_size}
                  </p>
                </div>
                <button
                  onClick={() => handleDownload(doc)}
                  className="shrink-0 bg-gov-brown hover:bg-gov-brown-dark text-white text-xs font-bold px-3 py-2 rounded transition"
                >
                  <i className="fa-solid fa-download mr-1" /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}