import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer({ onShowToast }) {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    onShowToast('Successfully subscribed to the official Counseling Division newsletter!');
    setEmail('');
  };

  return (
    <footer className="bg-navy-dark text-slate-300 pt-14 pb-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
        {/* Col 1: Contact */}
        <div className="space-y-3">
          <h4 className="text-white font-extrabold text-base">Counseling Division</h4>
          <p className="text-xs leading-relaxed">
            Ministry of Rural Development, Social Security and Community Empowerment<br />
            Sethsiripaya – Stage II, Battaramulla, Sri Lanka.
          </p>
          <p className="text-xs"><i className="fa-solid fa-phone text-gold mr-2"></i> +94 11 286 2441 / 1920</p>
          <p className="text-xs"><i className="fa-solid fa-fax text-gold mr-2"></i> +94 11 286 2442</p>
          <p className="text-xs"><i className="fa-solid fa-envelope text-gold mr-2"></i> info@counseling.gov.lk</p>
          <div className="flex gap-3 pt-2 text-sm">
            <a href="#" aria-label="Facebook" className="hover:text-gold transition"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" aria-label="YouTube" className="hover:text-gold transition"><i className="fa-brands fa-youtube"></i></a>
            <a href="#" aria-label="X Twitter" className="hover:text-gold transition"><i className="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-gold font-bold text-xs uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-gold transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition">About Us &amp; Vision</Link></li>
            <li><Link to="/services" className="hover:text-gold transition">Counseling Services</Link></li>
            <li><Link to="/directory" className="hover:text-gold transition">District Directory</Link></li>
            <li><Link to="/bulletins?tab=circulars" className="hover:text-gold transition">Downloads &amp; Circulars</Link></li>
          </ul>
        </div>

        {/* Col 3: Portals & Newsletter */}
        <div className="space-y-5">
          <div>
            <h4 className="text-gold font-bold text-xs uppercase tracking-wider mb-3">Government Portals</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="https://www.gov.lk" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">Official Web Portal (gov.lk)</a></li>
              <li><a href="https://www.president.gov.lk" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">Presidential Secretariat</a></li>
              <li><a href="https://www.pmoffice.gov.lk" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">Prime Minister's Office</a></li>
              <li><a href="https://www.gic.gov.lk" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">Gov. Information Center (1919)</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-bold text-xs uppercase tracking-wider mb-2">Newsletter</h4>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-3 py-1.5 text-xs rounded bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-gold"
              />
              <button type="submit" className="bg-gold hover:bg-amber-500 text-navy font-bold text-xs px-3 py-1.5 rounded transition shrink-0">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Col 4: Interactive Map */}
        <div>
          <h4 className="text-gold font-bold text-xs uppercase tracking-wider mb-4">Our Location</h4>
          <div className="w-full h-44 rounded-xl overflow-hidden border-2 border-white/15 shadow-lg bg-navy">
            <iframe
              title="Sethsiripaya Stage II Battaramulla Location Map"
              src="https://www.google.com/maps?q=Sethsiripaya+Stage+II,+Battaramulla,+Sri+Lanka&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href="https://maps.google.com/?q=Sethsiripaya+Stage+II,+Battaramulla,+Sri+Lanka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] text-gold hover:text-gold-light mt-2.5 font-semibold transition"
          >
            <i className="fa-solid fa-diamond-turn-right"></i> Open in Google Maps
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
        <p>© 2026 Counseling Division. All Rights Reserved.</p>
      </div>
    </footer>
  );
}