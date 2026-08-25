export interface JournalArticle {
  id: string;
  title: string;
  chapter: string;
  date: string;
  author: string;
  readTime: string;
  quote: string;
  excerpt: string;
  image: string;
  aspectRatio: 'square' | 'portrait' | 'landscape';
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'soul-of-jazan',
    title: 'The Terraced Slopes of Mount Faifa: 1,900 Meters Above Sea Level',
    chapter: 'VOLUME I — THE ORIGINS',
    date: 'Autumn Harvest 2026',
    author: 'Faisal Al-Jazani, Master Agronomist',
    readTime: '4 min read',
    quote: 'Our ancestors carved these stone terraces by hand centuries ago. Watered by morning mountain mist, every cherry matures in slow perfection.',
    excerpt: 'Deep in the southwestern highlands of Saudi Arabia, the mist-shrouded peaks of Jazan create a unique microclimate where wild Arabica coffee trees have flourished for over 300 years.',
    image: '/images/journal-mountains.png',
    aspectRatio: 'portrait',
  },
  {
    id: 'architecture-of-stillness',
    title: 'Designing Spaces of Quiet Hospitality in Riyadh DQ',
    chapter: 'VOLUME II — ARCHITECTURE',
    date: 'Summer 2026',
    author: 'Elena Vance, Principal Architect',
    readTime: '6 min read',
    quote: 'We wanted the cafe to feel like a modern sanctuary — stone that absorbs harsh sunlight, curves that calm the mind, and the perfume of fresh roast.',
    excerpt: 'How travertine stone, brushed warm copper, and indirect twilight illuminations fuse to create a peaceful sanctuary for specialty coffee lovers.',
    image: '/images/hero-interior.png',
    aspectRatio: 'landscape',
  },
  {
    id: 'the-art-of-qahwa',
    title: 'Reimagining Royal Saudi Qahwa for the Global Stage',
    chapter: 'VOLUME III — THE RITUAL',
    date: 'Spring 2026',
    author: 'Sarah Al-Mansoor, Head Barista',
    readTime: '5 min read',
    quote: 'Qahwa is not merely a warm beverage; it is Saudi hospitality distilled into gold. We balance green cardamom with single-origin sweetness.',
    excerpt: 'Combining centuries-old ceremonial ritual with modern specialty extraction technology to elevate traditional Saudi coffee.',
    image: '/images/journal-barista.png',
    aspectRatio: 'square',
  },
  {
    id: 'canyon-sanctuary-alula',
    title: 'Where Ancient Stone Meets Specialty Extraction in AlUla',
    chapter: 'VOLUME IV — SANCTUARIES',
    date: 'Winter Harvest',
    author: 'Tareq Al-Ghamdi',
    readTime: '3 min read',
    quote: 'Drinking an espresso beneath 2,000-year-old sandstone cliffs under an unpolluted starry night.',
    excerpt: 'Exploring the harmony between glass-walled contemporary design and AlUla’s majestic ancient desert landscape.',
    image: '/images/alula-sanctuary.png',
    aspectRatio: 'landscape',
  },
];
