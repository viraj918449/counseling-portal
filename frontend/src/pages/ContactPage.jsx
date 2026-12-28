import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { lang } = useLanguage();

  const heading =
    lang === 'si'
      ? 'අභ්‍යන්තර කටයුතු ඒකකයට රහස්‍ය පැමිණිල්ලක් හෝ විමසීමක් ඉදිරිපත් කිරීමට පහත QR කේතය ස්කෑන් කරන්න'
      : lang === 'ta'
      ? 'உள் விவகாரப் பிரிவில் உங்கள் இரகசிய விசாரணை அல்லது புகாரைச் சமர்ப்பிக்க கீழே உள்ள QR குறியீட்டை ஸ்கேன் செய்யவும்'
      : 'Please scan the QR code provided below to lodge your confidential inquiry or complaint with the Internal Affairs Unit';

  const unitLabel =
    lang === 'si'
      ? 'අභ්‍යන්තර කටයුතු ඒකකය'
      : lang === 'ta'
      ? 'உள் விவகாரப் பிரிவு'
      : 'INTERNAL AFFAIRS UNIT';

  const scanLabel =
    lang === 'si'
      ? 'කරුණාකර QR කේතය ස්කෑන් කරන්න'
      : lang === 'ta'
      ? 'QR குறியீட்டை ஸ்கேன் செய்யவும்'
      : 'PLEASE SCAN THE QR CODE';

  return (
    <section className="bg-gov-sand py-12 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gov-cream rounded-2xl p-6 sm:p-8 border border-gov-border shadow-md">
          <h3 className="text-center text-sm sm:text-base font-bold text-gov-brown mb-6">
            {heading}
          </h3>

          <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
            {/* Emblem Card */}
            <div className="bg-white rounded-xl border border-gov-brown overflow-hidden shadow-sm flex flex-col">
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-32 h-32 rounded-full bg-gov-yellow border-4 border-gov-brown flex items-center justify-center text-gov-brown text-5xl">
                  <i className="fa-solid fa-shield-halved" />
                </div>
              </div>
              <div className="bg-gov-yellow text-gov-brown text-center text-xs font-extrabold py-2.5 border-t border-gov-brown">
                {unitLabel}
              </div>
            </div>

            {/* QR Code Card */}
            <div className="bg-white rounded-xl border border-gov-brown overflow-hidden shadow-sm flex flex-col">
              <div className="flex-1 flex items-center justify-center p-6">
                <svg
                  viewBox="0 0 120 120"
                  className="w-32 h-32"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="QR Code"
                >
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
                {scanLabel}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}