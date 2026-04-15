import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../../data/pgData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <div className="footer__logo-icon">॥</div>
            <div>
              <span className="footer__logo-title">Sai Ganesh PG</span>
              <span className="footer__logo-sub">For Gents · Bengaluru</span>
            </div>
          </div>
          <p className="footer__tagline">
            Your home away from home. Safe, affordable, and comfortable PG accommodation
            in the heart of Garudacharpalya.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Quick Links</h4>
          <ul className="footer__list">
            {['#home','#rooms','#amenities','#gallery','#location','#contact'].map((href) => (
              <li key={href}>
                <button
                  className="footer__link"
                  onClick={() => {
                    const el = document.querySelector(href);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {href.replace('#', '').replace(/^\w/, (c) => c.toUpperCase()).replace('-', ' ')}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__col-title">Contact Us</h4>
          <ul className="footer__contact-list">
            {CONTACT_INFO.phone.map((p) => (
              <li key={p}>
                <a href={`tel:${p}`} className="footer__contact-item">
                  <Phone size={15} />
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`} className="footer__contact-item">
                <Mail size={15} />
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="footer__contact-item footer__address">
              <MapPin size={15} style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__maps-link"
              >
                <ExternalLink size={14} />
                Open in Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {year} Sai Ganesh PG For Gents. All rights reserved.</p>
          <p className="footer__note">Garudacharpalya, Bengaluru, Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
