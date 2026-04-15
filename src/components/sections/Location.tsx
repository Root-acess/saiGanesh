import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import { CONTACT_INFO, NEARBY } from '../../data/pgData';
import './Location.css';

// Exact coordinates from the Google Maps URL
const LAT = 12.9893176;
const LNG = 77.6989194;

export default function Location() {
  const googleMapsUrl = CONTACT_INFO.googleMapsUrl;

  // Google Maps Embed API — no API key needed for basic embed
  // Using the place ID directly from the URL for reliability
  const embedSrc = `https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed&hl=en`;

  return (
    <section id="location" className="location section-pad">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Where We Are</p>
          <h2 className="section-title">Location &amp; Nearby</h2>
          <p className="section-subtitle">
            Strategically located in Garudacharpalya — close to IT hubs, metro stations,
            and everyday conveniences.
          </p>
        </div>

        <div className="location__layout">
          {/* Map panel */}
          <div className="location__map-panel">
            <iframe
              title="Sai Ganesh PG on Google Maps"
              src={embedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay button so users can open maps easily */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location__open-maps"
            >
              <Navigation size={16} />
              Get Directions
            </a>
          </div>

          {/* Info panel */}
          <div className="location__info">
            <div className="location__address-card">
              <MapPin size={22} className="location__pin" />
              <div>
                <h4 className="location__address-title">Our Address</h4>
                <p className="location__address-text">{CONTACT_INFO.address}</p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location__maps-btn"
                >
                  <ExternalLink size={15} />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="location__nearby">
              <h4 className="location__nearby-title">Nearby Landmarks</h4>
              <ul className="location__nearby-list">
                {NEARBY.map((item) => (
                  <li key={item} className="location__nearby-item">
                    <span className="location__nearby-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Transport tags */}
            <div className="location__transport">
              <span className="location__transport-tag">🚇 Metro Accessible</span>
              <span className="location__transport-tag">🚌 Bus Routes</span>
              <span className="location__transport-tag">🛵 Bike-Friendly</span>
              <span className="location__transport-tag">🚗 Car Parking</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
