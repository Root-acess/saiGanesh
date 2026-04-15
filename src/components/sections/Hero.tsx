import { Phone, ChevronDown, MapPin, Star, Wifi, Car, Utensils } from 'lucide-react';
import { CONTACT_INFO } from '../../data/pgData';
import './Hero.css';

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      {/* Background - layered images */}
      <div className="hero__bg">
        <div className="hero__bg-overlay" />
        {/* Main background: warm Bangalore residential building */}
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1800&q=90"
          alt="Sai Ganesh PG Accommodation"
          className="hero__bg-img"
        />
      </div>

      {/* Decorative pattern */}
      <div className="hero__pattern" />

      <div className="container hero__content">
        {/* Badge */}
        <div className="hero__badge animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <Star size={13} fill="currentColor" />
          Trusted Gents PG in Garudacharpalya, Bengaluru
          <Star size={13} fill="currentColor" />
        </div>

        <h1 className="hero__title animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Sai Ganesh PG
          <span className="hero__title-sub">Your Home Away From Home</span>
        </h1>

        <p className="hero__tagline animate-fade-up" style={{ animationDelay: '0.35s' }}>
          Premium paying guest accommodation for gents — with home-cooked meals,
          high-speed Wi-Fi, <strong>big parking</strong>, and 24/7 security.
          Rooms from <strong>₹6,000/month</strong>.
        </p>

        {/* Feature pills */}
        <div className="hero__pills animate-fade-up" style={{ animationDelay: '0.42s' }}>
          <span className="hero__pill"><Wifi size={13} /> Free Wi-Fi</span>
          <span className="hero__pill"><Utensils size={13} /> 3 Meals/Day</span>
          <span className="hero__pill"><Car size={13} /> Big Parking — Free</span>
          <span className="hero__pill"><MapPin size={13} /> Near Metro</span>
        </div>

        {/* Stats row */}
        <div className="hero__stats animate-fade-up" style={{ animationDelay: '0.55s' }}>
          {[
            { value: '5+', label: 'Years Serving' },
            { value: '100+', label: 'Happy Residents' },
            { value: '4', label: 'Room Types' },
            { value: '24/7', label: 'Security' },
          ].map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hero__actions animate-fade-up" style={{ animationDelay: '0.65s' }}>
          <button className="btn-primary hero__btn-cta" onClick={() => scrollTo('#rooms')}>
            View Rooms & Pricing
          </button>
          <a href={`tel:${CONTACT_INFO.phone[0]}`} className="hero__call-btn">
            <Phone size={17} />
            {CONTACT_INFO.phone[0]}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="hero__scroll" onClick={() => scrollTo('#rooms')} aria-label="Scroll down">
        <ChevronDown size={24} />
      </button>
    </section>
  );
}
