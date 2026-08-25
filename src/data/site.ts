/**
 * Site content. Everything here comes from the café's own material —
 * its menu, its coffees, its rooms. No invented history.
 */

export interface Station {
  id: string;
  label: string;
  index: string;
}

export const STATIONS: Station[] = [
  { id: 'room',    label: 'The Room',   index: '01' },
  { id: 'menu',    label: 'Menu',       index: '02' },
  { id: 'kitchen', label: 'Worth the Trip', index: '03' },
  { id: 'coffee',  label: 'Our Coffee', index: '04' },
  { id: 'qahwa',   label: 'Qahwa',      index: '05' },
  { id: 'visit',   label: 'Visit',      index: '06' },
];

/** The three bags we roast and sell across the counter. */
export interface HouseCoffee {
  id: string;
  name: string;
  arabic: string;
  roast: string;
  notes: string[];
  price: string;
  weight: string;
  plate: string;
  plateAlt: string;
  blurb: string;
}

export const HOUSE_COFFEES: HouseCoffee[] = [
  {
    id: 'watad-reserve',
    name: 'Watad Reserve',
    arabic: 'جبل وتد',
    roast: 'Natural anaerobic · medium',
    notes: ['Wild berry', 'Dark honey', 'Bergamot'],
    price: 'SAR 98',
    weight: '250 g',
    plate: 'journal-barista',
    plateAlt: 'A barista pulling a shot of Watad Reserve at the bar',
    blurb: 'The house espresso. Fruit-forward enough that people who say they do not like coffee usually finish it.',
  },
  {
    id: 'faifa-highlands',
    name: 'Faifa Highlands',
    arabic: 'جبال فيفاء',
    roast: 'Sun-dried natural · light',
    notes: ['Jasmine', 'Dried fig', 'Toasted almond'],
    price: 'SAR 112',
    weight: '250 g',
    plate: 'pour-over',
    plateAlt: 'A Faifa Highlands filter being brewed through a ceramic cone',
    blurb: 'Our filter bar’s default. Floral on the nose, dried fruit underneath, and it stays good as it cools.',
  },
  {
    id: 'royal-qahwa-blend',
    name: 'Royal Qahwa Blend',
    arabic: 'القهوة الملكية',
    roast: 'Light golden roast',
    notes: ['Cardamom', 'Saffron', 'Dates'],
    price: 'SAR 88',
    weight: '250 g',
    plate: 'peaks-package',
    plateAlt: 'Jazean coffee bags in matte terracotta packaging',
    blurb: 'The blend we brew for the qahwa service, sold in bags so you can make it badly at home like the rest of us.',
  },
];

/** How the espresso is pulled. A small piece of house character. */
export const EXTRACTION = [
  { value: 9, unit: 'bar', label: 'Pressure', decimals: 0 },
  { value: 93, unit: '°C', label: 'Water', decimals: 0 },
  { value: 28, unit: 'sec', label: 'Contact', decimals: 0 },
];

/** Menu categories carry their own photograph and one line of voice. */
export const CATEGORY_ART: Record<string, { plate: string; alt: string; line: string }> = {
  all: {
    plate: 'cafe-morning',
    alt: 'The counter in the morning, light across the bar',
    line: 'Everything we make, in one list.',
  },
  heritage: {
    plate: 'qahwa-ceremony',
    alt: 'Qahwa poured from a brass dallah into a small cup',
    line: 'Poured from the dallah, served with dates.',
  },
  filter: {
    plate: 'pour-over',
    alt: 'A filter coffee brewed through a ceramic cone',
    line: 'Brewed one cup at a time, at the filter bar.',
  },
  espresso: {
    plate: 'crema-macro',
    alt: 'Crema swirling on a fresh espresso',
    line: 'Pulled short, drunk standing up.',
  },
  cold: {
    plate: 'cherries-macro',
    alt: 'Coffee cherries, the husk used for cascara',
    line: 'Long steeps, tall glasses, plenty of ice.',
  },
  pastry: {
    plate: 'date-tart',
    alt: 'A date and pistachio tart, cut open',
    line: 'Baked here every morning. They go early.',
  },
};

/** Four things people come back for. Each has a photograph that is
 *  genuinely of that thing — no stand-ins. */
export interface KitchenItem {
  id: string;
  name: string;
  arabic: string;
  price: string;
  note: string;
  plate: string;
  plateAlt: string;
}

export const KITCHEN: KitchenItem[] = [
  {
    id: 'date-tart',
    name: 'Date & Pistachio Tart',
    arabic: 'تارت التمر والفستق',
    price: 'SAR 38',
    note: 'Puff pastry, date reduction, roasted pistachio cream, orange blossom glaze.',
    plate: 'date-tart',
    plateAlt: 'Date and pistachio tart with a glazed top',
  },
  {
    id: 'watad-espresso',
    name: 'Watad Reserve Espresso',
    arabic: 'إسبريسو جبل وتد',
    price: 'SAR 28',
    note: 'Our house shot. Berry and dark honey, pulled short and handed over the counter.',
    plate: 'crema-macro',
    plateAlt: 'Crema swirling on a freshly pulled espresso',
  },
  {
    id: 'qahwa-service',
    name: 'Qahwa & Dates',
    arabic: 'قهوة وتمر',
    price: 'SAR 42',
    note: 'Light golden roast with cardamom and saffron, poured at the table. Sukari dates alongside.',
    plate: 'qahwa-ceremony',
    plateAlt: 'Qahwa being poured beside a bowl of dates',
  },
  {
    id: 'cascara',
    name: 'Cascara Citrus Tonic',
    arabic: 'تونيك القشرة والتوت',
    price: 'SAR 32',
    note: 'Coffee cherry husk steeped cold for a day, citrus zest, sparkling and dry.',
    plate: 'cherries-macro',
    plateAlt: 'Ripe coffee cherries, whose husk becomes cascara',
  },
];
