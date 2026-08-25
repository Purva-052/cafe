export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  category: 'espresso' | 'filter' | 'heritage' | 'cold' | 'pastry';
  price: string;
  origin?: string;
  elevation?: string;
  process?: string;
  notes: string[];
  description: string;
  isSignature?: boolean;
  /** Specimen plate. Coffees show their terrain; food shows itself. */
  plate: string;
  plateAlt: string;
}

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Creations' },
  { id: 'heritage', label: 'Saudi Heritage Qahwa' },
  { id: 'filter', label: 'Single Origin Filter' },
  { id: 'espresso', label: 'Espresso & Signature' },
  { id: 'cold', label: 'Cold Brew & Infusions' },
  { id: 'pastry', label: 'Artisanal Pastries' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'watad-espresso',
    plate: 'farmer-highlands',
    plateAlt: 'The terraces of Mount Watad at harvest',
    name: 'Watad Reserve Espresso',
    arabicName: 'إسبريسو جبل وتد',
    category: 'espresso',
    price: 'SAR 28',
    origin: 'Watad Mountain, Jazan',
    elevation: '1,850m',
    process: 'Natural Anaerobic Fermentation',
    notes: ['Wild Berry', 'Dark Honey', 'Cardamom Bloom', 'Bergamot Velvet'],
    description: 'Our benchmark single-origin espresso. Cultivated on the terraced slopes of Mount Watad, roasted to accentuate natural fruit sweetness and aromatic spice notes.',
    isSignature: true,
  },
  {
    id: 'faifa-filter',
    plate: 'journal-mountains',
    plateAlt: 'Cloud sitting on the Faifa terraces',
    name: 'Faifa Highlands Pour-Over',
    arabicName: 'مقطرة جبال فيفاء',
    category: 'filter',
    price: 'SAR 34',
    origin: 'Faifa Mountain, Jazan',
    elevation: '1,920m',
    process: 'Sun-Dried Natural',
    notes: ['Jasmine Blossom', 'Dried Fig', 'Toasted Almond', 'Cinnamon Silk'],
    description: 'Precision pour-over brewed through handcrafted ceramic V60. Delicate floral aromatics layered over deep dried stone fruit and a smooth honeyed body.',
    isSignature: true,
  },
  {
    id: 'royal-qahwa',
    plate: 'qahwa-ceremony',
    plateAlt: 'Saudi qahwa poured from a brass dallah',
    name: 'Royal Jazean Qahwa',
    arabicName: 'القهوة السعودية الملكية',
    category: 'heritage',
    price: 'SAR 42',
    origin: 'Jazan Blend Micro-Lot',
    elevation: '1,750m - 1,950m',
    process: 'Light Golden Roast with Cardamom',
    notes: ['Green Cardamom', 'Taif Rosewater', 'Saffron Threads', 'Dried Dates'],
    description: 'Traditional light-roasted Saudi coffee infused with hand-selected green cardamom, organic saffron, and Taif rose essence. Served with organic Medina Sukari dates.',
    isSignature: true,
  },
  {
    id: 'cascara-tonic',
    plate: 'cherries-macro',
    plateAlt: 'Ripe coffee cherries, the husk used for cascara',
    name: 'Cascara Citrus Tonic',
    arabicName: 'تونيك القشرة والتوت',
    category: 'cold',
    price: 'SAR 32',
    origin: 'Al Areef Coffee Cherry Husk',
    elevation: '1,800m',
    process: 'Sun-Cured Cascara Steep',
    notes: ['Wild Hibiscus', 'Blood Orange', 'Sparkling Mineral', 'Honey-Bush'],
    description: 'Refreshing sparkling tonic crafted from upcycled Jazan coffee cherry husks (cascara), cold-steeped for 24 hours with local citrus zest and botanical herbs.',
  },
  {
    id: 'alareef-nitro',
    plate: 'crema-macro',
    plateAlt: 'Crema swirling on a fresh extraction',
    name: 'Al Areef Velvet Nitro',
    arabicName: 'نيترو جبل العريف',
    category: 'cold',
    price: 'SAR 36',
    origin: 'Al Areef Mountain',
    elevation: '1,780m',
    process: '72-hr Cold Extraction',
    notes: ['Dark Chocolate', 'Toasted Hazelnut', 'Creamy Crema'],
    description: 'Slow-extracted micro-lot coffee infused with pure nitrogen for a cascading velvet pour and naturally sweet, creamy chocolate finish without added dairy.',
  },
  {
    id: 'khayalah-cortado',
    plate: 'pour-over',
    plateAlt: 'A cortado being built at the counter',
    name: 'Khayalah Amber Cortado',
    arabicName: 'كورتادو جبل خيالة',
    category: 'espresso',
    price: 'SAR 26',
    origin: 'Khayalah Mountain',
    elevation: '1,700m',
    process: 'Washed Arabica',
    notes: ['Salted Caramel', 'Cacao Nibs', 'Textured Steamed Milk'],
    description: 'Equal balance of double-shot Khayalah espresso and silk-textured warm milk served in an unglazed ceramic glass.',
  },
  {
    id: 'pistachio-date-tart',
    plate: 'date-tart',
    plateAlt: 'Date and pistachio tart, cut',
    name: 'Madinah Date & Pistachio Tart',
    arabicName: 'تارت التمر والفستق',
    category: 'pastry',
    price: 'SAR 38',
    notes: ['Organic Dates', 'Green Pistachio', 'Orange Blossom', 'Flaky Butter Crust'],
    description: 'Handcrafted puff pastry filled with organic date reduction, roasted green pistachio cream, and delicate orange blossom glaze.',
  },
  {
    id: 'cardamom-brioche',
    plate: 'journal-barista',
    plateAlt: 'The bake counter in the morning',
    name: 'Cardamom Saffron Babka',
    arabicName: 'بابكا الهيل والزعفران',
    category: 'pastry',
    price: 'SAR 34',
    notes: ['Cardamom Butter Swirl', 'Saffron Glaze', 'Toasted Sesame'],
    description: 'Slow-fermented French brioche swirled with roasted cardamom paste and drizzled with saffron honey.',
  },
];
