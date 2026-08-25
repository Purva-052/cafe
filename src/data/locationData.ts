export interface SanctuaryLocation {
  id: string;
  name: string;
  arabicName: string;
  city: string;
  tagline: string;
  address: string;
  hours: string;
  phone: string;
  status: 'Open Today' | 'Tasting Available';
  image: string;
  mapCoordinates: { lat: number; lng: number };
  highlights: string[];
}

export const LOCATIONS: SanctuaryLocation[] = [
  {
    id: 'riyadh-dq',
    name: 'Diplomatic Quarter Sanctuary',
    arabicName: 'الملاذ - الحي الدبلوماسي، الرياض',
    city: 'Riyadh',
    tagline: 'Architectural flagship surrounded by desert flora and travertine stone',
    address: 'Wadi Hanifah Drive, Diplomatic Quarter, Riyadh 12512',
    hours: 'Sun – Thu: 07:00 AM – 11:00 PM | Fri – Sat: 08:00 AM – 12:00 AM',
    phone: '+966 11 482 9100',
    status: 'Open Today',
    image: '/images/hero-interior.png',
    mapCoordinates: { lat: 24.6853, lng: 46.6214 },
    highlights: ['Cupping Room & Aroma Bar', 'Private Reserve Lounge', 'Barista Masterclasses', 'Saudi Qahwa Ceremony'],
  },
  {
    id: 'alula-old-town',
    name: 'AlUla Canyon Sanctuary',
    arabicName: 'ملاذ العلا - العلا القديمة',
    city: 'AlUla',
    tagline: 'Immersive glass pavilion integrated into red sandstone canyons',
    address: 'Old Town Heritage Oasis, AlUla 43511',
    hours: 'Mon – Sun: 08:00 AM – 11:30 PM',
    phone: '+966 14 883 2050',
    status: 'Tasting Available',
    image: '/images/alula-sanctuary.png',
    mapCoordinates: { lat: 26.6178, lng: 37.9234 },
    highlights: ['Stargazing Espresso Deck', 'Traditional Mudbrick Roastery', 'Ancient Spice Tasting', 'Desert Sunset Sessions'],
  },
  {
    id: 'jeddah-corniche',
    name: 'Jeddah Waterfront Reserve',
    arabicName: 'محمية واجهة جدة البحرية',
    city: 'Jeddah',
    tagline: 'Panoramic Red Sea views with oceanic coffee infusions',
    address: 'North Corniche Road, Ash Shati, Jeddah 23513',
    hours: 'Mon – Sun: 07:00 AM – 12:30 AM',
    phone: '+966 12 606 8840',
    status: 'Open Today',
    image: '/images/pour-over.png',
    mapCoordinates: { lat: 21.5794, lng: 39.1082 },
    highlights: ['Ocean View Espresso Terrace', 'Cold Brew Mixology Lab', 'Fresh Baked Babka Daily', 'Seaside Sunset Cupping'],
  },
];
