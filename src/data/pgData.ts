import type { RoomPlan, Amenity, Testimonial, ContactInfo, GalleryPhoto } from '../types';

export const ROOM_PLANS: RoomPlan[] = [
  {
    id: 'single',
    type: 'Single Occupancy',
    sharing: 1,
    price: 12000,
    amenities: [
      'Private room',
      'Single bed with mattress',
      'Study table & chair',
      'Wardrobe',
      'AC (optional)',
      'Attached/shared bathroom',
      'Wi-Fi included',
    ],
    available: true,
    tag: 'Maximum Privacy',
  },
  {
    id: 'double',
    type: 'Double Sharing',
    sharing: 2,
    price: 8500,
    amenities: [
      'Shared room (2 persons)',
      'Individual beds with mattress',
      'Study table & chair',
      'Shared wardrobe',
      'Fan / AC room',
      'Shared bathroom',
      'Wi-Fi included',
    ],
    available: true,
    tag: 'Most Popular',
  },
  {
    id: 'triple',
    type: 'Triple Sharing',
    sharing: 3,
    price: 7000,
    amenities: [
      'Shared room (3 persons)',
      'Individual beds with mattress',
      'Individual lockers',
      'Fan room',
      'Shared bathroom',
      'Wi-Fi included',
    ],
    available: true,
    tag: 'Best Value',
  },
  {
    id: 'quad',
    type: 'Four Sharing',
    sharing: 4,
    price: 6000,
    amenities: [
      'Shared room (4 persons)',
      'Individual beds with mattress',
      'Individual lockers',
      'Fan room',
      'Shared bathroom',
      'Wi-Fi included',
    ],
    available: false,
  },
];

export const AMENITIES: Amenity[] = [
  {
    icon: 'Wifi',
    title: 'High-Speed Wi-Fi',
    description: 'Unlimited broadband internet throughout the property for work and leisure.',
  },
  {
    icon: 'Utensils',
    title: 'Home-Cooked Meals',
    description: 'Nutritious breakfast, lunch, and dinner prepared fresh daily.',
  },
  {
    icon: 'Car',
    title: 'Large Parking Area',
    description: 'Spacious parking for bikes and cars — no more street parking worries.',
  },
  {
    icon: 'Droplets',
    title: '24/7 Water Supply',
    description: 'Continuous water supply with hot water availability every morning.',
  },
  {
    icon: 'Zap',
    title: 'Power Backup',
    description: 'Inverter backup ensures no interruptions during power cuts.',
  },
  {
    icon: 'Shield',
    title: 'CCTV Security',
    description: '24/7 CCTV surveillance for your safety and peace of mind.',
  },
  {
    icon: 'WashingMachine',
    title: 'Laundry Service',
    description: 'In-house washing machine available for residents to use.',
  },
  {
    icon: 'Tv',
    title: 'Common TV Area',
    description: 'Shared living room with cable TV to unwind after work.',
  },
  {
    icon: 'Refrigerator',
    title: 'Kitchen Access',
    description: 'Common kitchen with fridge access for personal cooking.',
  },
  {
    icon: 'MapPin',
    title: 'Prime Location',
    description: 'Located in Garudacharpalya, close to IT parks, metro & market.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rohit Sharma',
    duration: 'Resident for 2 years',
    rating: 5,
    review:
      'Best PG I have stayed in Bangalore. The food is excellent and feels just like home. The parking space for my bike is huge — never any issues.',
  },
  {
    id: '2',
    name: 'Arjun Reddy',
    duration: 'Resident for 8 months',
    rating: 5,
    review:
      'Very clean rooms and cooperative management. The Wi-Fi is fast and never goes down. Location is perfect for reaching Whitefield IT park.',
  },
  {
    id: '3',
    name: 'Suresh Kumar',
    duration: 'Resident for 1.5 years',
    rating: 4,
    review:
      'Reasonable pricing, spacious rooms, and great atmosphere. The mess food is very good — South Indian style. Highly recommend for working professionals.',
  },
  {
    id: '4',
    name: 'Kiran Patel',
    duration: 'Resident for 6 months',
    rating: 5,
    review:
      'I was looking for a PG with car parking — this is the only one in the area that has a proper parking lot. Management is very helpful.',
  },
];

export const CONTACT_INFO: ContactInfo = {
  phone: ['+91 98765 43210', '+91 80123 45678'],
  email: 'saiganeshipg@gmail.com',
  address: 'Sai Ganesh PG, Garudacharpalya, Bengaluru, Karnataka – 560048',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d77.6963444!3d12.9893176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1106be6b09d5%3A0x268c8f54b4660514!2sSai%20Ganesh%20PG%20For%20Gent\'s!5e0!3m2!1sen!2sin!4v1713000000000!5m2!1sen!2sin',
  googleMapsUrl: 'https://maps.app.goo.gl/FgJ9Gskt2GiGfZ1d8',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Using placeholder images - replace with actual photos
  {
    id: 'room-1',
    src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    alt: 'Single occupancy room with comfortable bed',
    category: 'room',
  },
  {
    id: 'room-2',
    src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    alt: 'Shared room with neat beds',
    category: 'room',
  },
  {
    id: 'room-3',
    src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    alt: 'Well-furnished double sharing room',
    category: 'room',
  },
  {
    id: 'common-1',
    src: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=800&q=80',
    alt: 'Common living area with TV',
    category: 'common',
  },
  {
    id: 'common-2',
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    alt: 'Dining area and kitchen',
    category: 'common',
  },
  {
    id: 'parking-1',
    src: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&q=80',
    alt: 'Spacious parking area for bikes and cars',
    category: 'parking',
  },
  {
    id: 'parking-2',
    src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80',
    alt: 'Vehicle parking space',
    category: 'parking',
  },
  {
    id: 'exterior-1',
    src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    alt: 'PG building exterior',
    category: 'exterior',
  },
  {
    id: 'food-1',
    src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    alt: 'Home-cooked Indian meal',
    category: 'food',
  },
  {
    id: 'food-2',
    src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80',
    alt: 'Fresh South Indian breakfast',
    category: 'food',
  },
];

export const NEARBY: string[] = [
  'ITPL / Whitefield IT Park — 4 km',
  'Garudacharpalya Metro Station — 0.5 km',
  'Marathahalli Bridge — 6 km',
  'Manyata Tech Park — 12 km',
  'Phoenix Marketcity — 5 km',
  'Local Supermarket & Medicals — 200 m',
];
