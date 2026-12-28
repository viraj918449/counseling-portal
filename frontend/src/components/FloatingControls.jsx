import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingControls() {
  const { lang, setLang } = useLanguage();
  const [a11yOpen, setA11yOpen] = useState(false);

  const setFontSize = (px) => {
    document.documentElement.style.fontSize = `${px}px`;
  };

  const toggleHighContrast = () => {
    document.body.classList.toggle('high-contrast');
  };

  const langBtnClass = (code) =>
    code === lang
      ? 'px-2 py-1 rounded bg-gov-brown text-white transition'
      : 'px-2 py-1 rounded hover:bg-gov-beige transition';

  return (
    <div className="fixed right-3 top-28 z-40 flex flex-col items-end gap-2">
      {/* Trilingual Language Switcher */}
      <div className="flex items-center bg-gov-ivory/95 backdrop-blur border border-gov-border rounded shadow-sm p-0.5 text-[11px] font-semibold">
        <button onClick={() => setLang('en')} className={langBtnClass('en')}>
          English
        </button>
        <button onClick={() => setLang('si')} className={langBtnClass('si')}>
          සිංහල
        </button>
        <button onClick={() => setLang('ta')} className={langBtnClass('ta')}>
          தமிழ்
        </button>
      </div>

      {/* Accessibility Toggle Button */}
      <button
        onClick={() => setA11yOpen(!a11yOpen)}
        title="Accessibility Options"
        aria-label="Accessibility Options"
        className="w-11 h-8 rounded-full bg-gov-brown hover:bg-gov-brown-dark text-white shadow-md flex items-center justify-center transition"
      >
        <i className="fa-solid fa-universal-access text-base" />
      </button>

      {/* Accessibility Dropdown Menu */}
      {a11yOpen && (
        <div className="bg-gov-ivory border border-gov-border rounded-lg shadow-lg p-2.5 text-xs space-y-1.5 w-36">
          <div className="flex gap-1">
            <button onClick={() => setFontSize(14)} className="flex-1 py-1 bg-gov-beige rounded font-bold">
              A-
            </button>
            <button onClick={() => setFontSize(16)} className="flex-1 py-1 bg-gov-beige rounded font-bold">
              A
            </button>
            <button onClick={() => setFontSize(18)} className="flex-1 py-1 bg-gov-beige rounded font-bold">
              A+
            </button>
          </div>
          <button
            onClick={toggleHighContrast}
            className="w-full py-1 bg-gov-brown text-white rounded font-semibold"
          >
            High Contrast
          </button>
        </div>
      )}
    </div>
  );
}