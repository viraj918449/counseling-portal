export default function DownloadPage({ showToast }) {
  return (
    <section className="bg-gov-beige py-12 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gov-brown leading-snug">
          For a compassionate and confidential counseling platform
        </h2>
        <p className="text-lg sm:text-xl font-medium text-gov-olive mt-1 mb-6">
          රහස්‍යභාවය සුරකින මනෝවිද්‍යාත්මක උපදේශන සේවයක් උදෙසා
        </p>

        {/* Dark Toolbar PDF Preview Card */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-gov-border bg-[#323639]">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#2A2D30] text-slate-200 text-xs">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-bars" />
              <span className="font-mono font-semibold">01.pdf</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <span className="bg-black/40 px-2 py-0.5 rounded">1 / 18</span>
              <span>100%</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => showToast('Downloading National Counseling Policy (01.pdf)...')}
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
                National Counseling Policy &amp; Code of Ethics Handbook
              </h3>
              <p className="text-xs text-slate-600 mt-2">
                Ministry of Rural Development, Social Security and Community Empowerment
              </p>
              <div className="mt-6 flex gap-2">
                <button
                  onClick={() => showToast('Downloading 01.pdf (2.4 MB)...')}
                  className="bg-gov-brown hover:bg-gov-brown-dark text-white text-xs font-bold px-4 py-2 rounded transition"
                >
                  Download Full PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}