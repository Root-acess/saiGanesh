import {
  Wifi, Utensils, Car, Droplets, Zap, Shield,
  Tv, MapPin, Refrigerator
} from 'lucide-react';
import { AMENITIES } from '../../data/pgData';
import './Amenities.css';

// Parking highlight icon import
import { ParkingSquare } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  Wifi,
  Utensils,
  Car,
  Droplets,
  Zap,
  Shield,
  WashingMachine: Tv, // placeholder - use Tv icon for washing machine
  Tv,
  Refrigerator,
  MapPin,
};

export default function Amenities() {
  return (
    <section id="amenities" className="amenities section-pad">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">Amenities &amp; Facilities</h2>
          <p className="section-subtitle">
            Everything you need for a comfortable and productive stay — included in your monthly rent.
          </p>
        </div>

        {/* Parking highlight card */}
        <div className="amenities__parking-banner">
          <div className="amenities__parking-icon">
            <ParkingSquare size={48} strokeWidth={1.5} />
          </div>
          <div className="amenities__parking-text">
            <h3>Big Parking Available</h3>
            <p>
              We have one of the largest parking areas among PGs in the area —
              accommodating <strong>bikes, scooters, and cars</strong> with no extra charge.
              No street parking hassles, ever.
            </p>
          </div>
          <div className="amenities__parking-badge">FREE</div>
        </div>

        {/* Amenities grid */}
        <div className="amenities__grid">
          {AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.icon] || MapPin;
            return (
              <div key={amenity.title} className="amenity-card">
                <div className="amenity-card__icon">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h4 className="amenity-card__title">{amenity.title}</h4>
                <p className="amenity-card__desc">{amenity.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
