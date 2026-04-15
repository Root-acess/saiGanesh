import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../../data/pgData';
import type { GalleryPhoto } from '../../types';
import './Gallery.css';

type Category = 'all' | GalleryPhoto['category'];

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'All Photos', value: 'all' },
  { label: 'Rooms', value: 'room' },
  { label: 'Common Areas', value: 'common' },
  { label: 'Parking', value: 'parking' },
  { label: 'Exterior', value: 'exterior' },
  { label: 'Food & Meals', value: 'food' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const filtered =
    activeCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" className="gallery section-pad">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <p className="section-eyebrow">Photo Gallery</p>
          <h2 className="section-title">See the Space</h2>
          <p className="section-subtitle">
            Take a virtual tour of Sai Ganesh PG — from rooms and common areas to our
            spacious parking and home-cooked meals.
          </p>
        </div>

        {/* Category tabs */}
        <div className="gallery__tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              className={`gallery__tab ${activeCategory === cat.value ? 'gallery__tab--active' : ''}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photos grid */}
        <div className="gallery__grid">
          {filtered.map((photo, idx) => (
            <div
              key={photo.id}
              className={`gallery__item gallery__item--${idx % 5 === 0 ? 'wide' : 'normal'}`}
              onClick={() => setLightboxPhoto(photo)}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-label">{photo.alt}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Add photos note */}
        <p className="gallery__note">
          📸 These are representative photos. Contact us for actual property photos.
        </p>
      </div>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div className="lightbox" onClick={() => setLightboxPhoto(null)}>
          <button className="lightbox__close" aria-label="Close">
            <X size={24} />
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} />
            <p className="lightbox__caption">{lightboxPhoto.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
