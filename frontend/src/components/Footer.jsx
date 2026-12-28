import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gov-beige border-t border-gov-border pt-12 pb-6 text-gov-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gov-border/80">
        {/* Col 1: Contact Info */}
        <div className="space-y-2.5 text-xs">
          <h4 className="text-base font-extrabold text-gov-brown underline decoration-gov-brown underline-offset-4 leading-snug">
            Counseling Division, Ministry of Rural Development, Social Security and Community Empowerment
          </h4>
          <p className="pt-1 leading-relaxed">
            09th Floor, Sethsiripaya Stage II
            <br />
            Battaramulla, Sri Lanka.
          </p>
          <p>
            <strong>Telephone:</strong> 011 286 2441
          </p>
          <p>
            <strong>Fax:</strong> 011 286 2442
          </p>
          <p>
            <strong>E mail:</strong> info@counseling.gov.lk
          </p>
          <div className="flex items-center gap-2 pt-2">
            <a
              href="https://www.facebook.com/counselingsrilanka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex w-8 h-8 rounded-full border border-gov-brown text-gov-brown hover:bg-gov-brown hover:text-white items-center justify-center transition"
            >
              <i className="fa-brands fa-facebook-f text-xs" />
            </a>
            <a
              href="https://youtube.com/@counselingsrilanka3094?si=G_jx8r3my-7eJa7R"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex w-8 h-8 rounded-full border border-gov-brown text-gov-brown hover:bg-gov-brown hover:text-white items-center justify-center transition"
            >
              <i className="fa-brands fa-youtube text-xs" />
            </a>
          </div>
        </div>

        {/* Col 2: Important Links */}
        <div className="text-xs space-y-2">
          <h4 className="font-extrabold text-gov-brown text-sm mb-3">Important Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="https://www.president.gov.lk" target="_blank" rel="noopener noreferrer" className="underline hover:text-gov-brown">
                Presidential Secretariat
              </a>
            </li>
            <li>
              <a href="https://www.pmoffice.gov.lk" target="_blank" rel="noopener noreferrer" className="underline hover:text-gov-brown">
                Prime Minister&apos;s Office
              </a>
            </li>
            <li>
              <a href="https://www.gov.lk" target="_blank" rel="noopener noreferrer" className="underline hover:text-gov-brown">
                Official Government Portal (gov.lk)
              </a>
            </li>
            <li>
              <a href="https://www.cleansrilanka.gov.lk/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gov-brown">
                Clean Sri Lanka
              </a>
            </li>
            <li>
              <a href="https://www.mrds.gov.lk/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gov-brown">
                Ministry of Rural Development, Social Security and Community Empowerment
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Quick Links */}
        <div className="text-xs space-y-2">
          <h4 className="font-extrabold text-gov-brown text-sm mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="underline hover:text-gov-brown">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="underline hover:text-gov-brown">
                Services
              </Link>
            </li>
            <li>
              <Link to="/download" className="underline hover:text-gov-brown">
                Downloads
              </Link>
            </li>
            <li>
              <Link to="/services" className="underline hover:text-gov-brown">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Embedded Google Map */}
        <div>
          <h4 className="font-extrabold text-gov-brown text-sm mb-3">Our Location</h4>
          <div className="w-full h-40 rounded-lg overflow-hidden border border-gov-brown/60 shadow-sm bg-white">
            <iframe
              title="Sethsiripaya Stage II Battaramulla Map"
              src="https://www.google.com/maps?q=Sethsiripaya+Stage+II,+Battaramulla,+Sri+Lanka&output=embed"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href="https://maps.google.com/?q=Sethsiripaya+Stage+II,+Battaramulla,+Sri+Lanka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-[11px] font-bold text-gov-brown underline"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 text-center text-[11px] text-gov-text/80">
        © Copyright <strong>Counseling Division, Ministry of Rural Development, Social Security and Community Empowerment</strong>. All Rights Reserved.
      </div>
    </footer>
  );
}