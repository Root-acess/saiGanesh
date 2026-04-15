import { Check, Users, IndianRupee, Phone } from 'lucide-react';
import { ROOM_PLANS } from '../../data/pgData';
import { CONTACT_INFO } from '../../data/pgData';
import './Rooms.css';

export default function Rooms() {
  return (
    <section id="rooms" className="rooms section-pad">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <p className="section-eyebrow">Accommodation Options</p>
          <h2 className="section-title">Rooms &amp; Pricing</h2>
          <p className="section-subtitle">
            Choose the sharing option that fits your budget and lifestyle. All rooms include
            meals, Wi-Fi, and essential amenities.
          </p>
        </div>

        {/* Cards grid */}
        <div className="rooms__grid">
          {ROOM_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`room-card ${plan.tag === 'Most Popular' ? 'room-card--featured' : ''} ${!plan.available ? 'room-card--unavailable' : ''}`}
            >
              {plan.tag && (
                <div className="room-card__tag">{plan.tag}</div>
              )}

              {/* Header */}
              <div className="room-card__header">
                <div className="room-card__sharing">
                  {Array.from({ length: plan.sharing }).map((_, i) => (
                    <Users key={i} size={18} />
                  ))}
                </div>
                <h3 className="room-card__type">{plan.type}</h3>
                <div className="room-card__price">
                  <IndianRupee size={20} strokeWidth={2.5} />
                  <span className="room-card__amount">
                    {plan.price.toLocaleString('en-IN')}
                  </span>
                  <span className="room-card__period">/ person / month</span>
                </div>
              </div>

              {/* Amenities */}
              <ul className="room-card__amenities">
                {plan.amenities.map((item) => (
                  <li key={item} className="room-card__amenity">
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Action */}
              {plan.available ? (
                <a
                  href={`tel:${CONTACT_INFO.phone[0]}`}
                  className={`room-card__cta ${plan.tag === 'Most Popular' ? 'room-card__cta--featured' : ''}`}
                >
                  <Phone size={15} />
                  Enquire Now
                </a>
              ) : (
                <div className="room-card__unavailable">Currently Full</div>
              )}
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="rooms__note">
          * Prices may vary based on floor, AC/non-AC, and availability. Contact us for the
          latest rates and availability. Advance booking recommended.
        </p>

        {/* Inclusions banner */}
        <div className="rooms__inclusions">
          <h4 className="rooms__inclusions-title">All Plans Include</h4>
          <div className="rooms__inclusions-grid">
            {[
              '3 Meals / Day (Breakfast, Lunch, Dinner)',
              'High-Speed Wi-Fi',
              'RO Drinking Water',
              'Common Areas Access',
              'CCTV Security',
              'Power Backup',
            ].map((item) => (
              <div key={item} className="rooms__inclusion-item">
                <Check size={15} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
