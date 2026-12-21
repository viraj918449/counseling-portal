import React from 'react';

export default function ContactPage({ onOpenBooking }) {
  return (
    <section className="py-16 sm:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-maroon font-bold text-xs uppercase tracking-widest">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">Contact Counseling Division</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5">
            <h3 className="text-xl font-extrabold text-navy">Head Office</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ministry of Rural Development, Social Security and Community Empowerment<br />
              Sethsiripaya – Stage II, Battaramulla, Sri Lanka.
            </p>
            <div className="space-y-3 text-sm text-slate-700 pt-2 border-t border-slate-100">
              <p><i className="fa-solid fa-phone-volume text-maroon w-6"></i> <strong>Hotline:</strong> 1920 / +94 11 286 2441</p>
              <p><i className="fa-solid fa-fax text-maroon w-6"></i> <strong>Fax:</strong> +94 11 286 2442</p>
              <p><i className="fa-solid fa-envelope text-maroon w-6"></i> <strong>Email:</strong> info@counseling.gov.lk</p>
              <p><i className="fa-regular fa-clock text-maroon w-6"></i> <strong>Hours:</strong> Mon – Fri: 8.30 A.M. – 4.15 P.M.</p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => onOpenBooking()}
                className="bg-maroon hover:bg-maroon-dark text-white font-bold px-6 py-3 rounded-lg shadow transition"
              >
                <i className="fa-regular fa-calendar-check text-gold mr-2"></i>Book an Online Appointment
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 h-80 lg:h-auto min-h-[320px]">
            <iframe
              title="Sethsiripaya Stage II Battaramulla Location Map"
              src="https://www.google.com/maps?q=Sethsiripaya+Stage+II,+Battaramulla,+Sri+Lanka&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}