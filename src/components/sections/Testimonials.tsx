import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/pgData';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials section-pad">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">What Residents Say</p>
          <h2 className="section-title">Happy Residents</h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from the people who call Sai Ganesh PG home.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="testimonial-card">
              <Quote size={32} className="testimonial-card__quote-icon" />
              <div className="testimonial-card__stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < t.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <p className="testimonial-card__review">{t.review}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <strong className="testimonial-card__name">{t.name}</strong>
                  <span className="testimonial-card__duration">{t.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
