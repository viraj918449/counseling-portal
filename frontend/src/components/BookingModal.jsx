import React, { useState, useEffect } from 'react';

export default function BookingModal({ isOpen, onClose, defaultService }) {
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [service, setService] = useState('Individual & Family Counseling');

  useEffect(() => {
    if (defaultService) setService(defaultService);
    if (isOpen) setSubmitted(false);
  }, [defaultService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const rand = Math.floor(1000 + Math.random() * 9000);
    setRefNumber(`CD-2026-${rand}`);
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="bg-navy text-white px-6 py-4 flex items-center justify-between border-b-4 border-gold sticky top-0">
          <h3 className="font-bold text-base sm:text-lg">
            <i className="fa-regular fa-calendar-check text-gold mr-2"></i>Online Counseling Appointment
          </h3>
          <button onClick={onClose} className="text-white/80 hover:text-gold text-2xl leading-none">&times;</button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-navy mb-1">Full Name *</label>
                <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="block font-semibold text-navy mb-1">NIC / ID (Optional)</label>
                <input type="text" placeholder="e.g. 199512345678" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-navy mb-1">Phone Number *</label>
                <input type="tel" required placeholder="+94 7X XXX XXXX" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="block font-semibold text-navy mb-1">District *</label>
                <select required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy">
                  {['Colombo', 'Gampaha', 'Kandy', 'Matale', 'Nuwara-Eliya', 'Kalutara', 'Kurunegala','Puttalama', 'Jaffna', 'Batticaloa', 'Anuradhapura','Polonnaruwa','Galle','Matara','Hambanthota','Trincomalee','Ampara','Wawuniya'].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold text-navy mb-1">Service Type *</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy"
              >
                <option>Individual &amp; Family Counseling</option>
                <option>Youth &amp; Adolescent Guidance</option>
                <option>Psychosocial Support</option>
                <option>Community Empowerment Programs</option>
                <option>Addiction Recovery Referral</option>
                <option>Elderly &amp; Social Welfare Counseling</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-navy mb-1">Preferred Date *</label>
                <input type="date" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="block font-semibold text-navy mb-1">Preferred Language *</label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-navy">
                  <option>Sinhala (සිංහල)</option>
                  <option>Tamil (தமிழ்)</option>
                  <option>English</option>
                </select>
              </div>
            </div>
            <label className="flex items-start gap-2 text-xs text-slate-600 pt-1">
              <input type="checkbox" required className="mt-0.5 accent-navy" />
              <span>I acknowledge that all information provided will be kept strictly confidential under the Code of Ethics of the Counseling Division.</span>
            </label>
            <button type="submit" className="w-full bg-maroon hover:bg-maroon-dark text-white font-bold py-3 rounded-xl shadow transition">
              Submit Appointment Request
            </button>
          </form>
        ) : (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto text-3xl">
              <i className="fa-solid fa-check"></i>
            </div>
            <h4 className="text-xl font-extrabold text-navy">Appointment Request Confirmed</h4>
            <p className="text-sm text-slate-600">Your request has been registered securely. A certified counseling officer will contact you shortly.</p>
            <div className="bg-surface border border-slate-200 rounded-xl p-4 inline-block">
              <span className="text-xs uppercase font-bold text-slate-500 block">Reference Number</span>
              <span className="text-2xl font-mono font-extrabold text-maroon">{refNumber}</span>
            </div>
            <div>
              <button onClick={onClose} className="bg-navy text-white font-bold px-6 py-2.5 rounded-lg hover:bg-navy-dark transition">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}