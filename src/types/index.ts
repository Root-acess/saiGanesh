// Room types
export interface RoomPlan {
  id: string;
  type: string;
  sharing: number; // number of people sharing
  price: number; // per month per person
  amenities: string[];
  available: boolean;
  tag?: string; // e.g. "Most Popular"
}

// Photo gallery
export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: 'room' | 'common' | 'parking' | 'exterior' | 'food';
}

// Amenity
export interface Amenity {
  icon: string;
  title: string;
  description: string;
}

// Testimonial
export interface Testimonial {
  id: string;
  name: string;
  duration: string;
  rating: number;
  review: string;
}

// Contact info
export interface ContactInfo {
  phone: string[];
  email: string;
  address: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
}
