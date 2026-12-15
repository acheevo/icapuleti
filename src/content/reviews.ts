// Google Maps → I Capuleti di Innamorato Giuseppe → Più recenti.
// Update the aggregate and the ten newest entries together, keeping Google's order.
export const googleReviews = {
  url: 'https://www.google.com/maps/place/I+Capuleti+di+Innamorato+Giuseppe/@45.5054698,11.406078,17z/data=!3m1!4b1!4m6!3m5!1s0x477f37c24755e1b5:0xc2faad54557f5c9f!8m2!3d45.5054698!4d11.406078!16s%2Fg%2F1vwlmzz2',
  checked: '2026-12-15',
  average: 4.2,
  topics: [
    { it: 'Impasto', en: 'Dough', count: 28 },
    { it: 'Cordiale', en: 'Friendly', count: 21 },
    { it: 'Ambiente', en: 'Atmosphere', count: 18 },
    { it: 'Glutine', en: 'Gluten', count: 9 },
    { it: 'Mezzogiorno', en: 'Lunchtime', count: 7 },
  ],
  distribution: [564, 293, 139, 46, 49], // Five stars down to one.
};

type Localized = { it: string; en: string };

export interface Review {
  name: string;
  rating: number;
  guide?: boolean;
  contributions?: number;
  excerpt?: Localized;
  note?: Localized;
  scores?: [food: number, service: number, atmosphere: number];
  pizza?: boolean;
}

export const reviews: Review[] = [
  {
    name: 'AP G', rating: 4, contributions: 1, scores: [4, 4, 4],
    note: { it: 'Weekend · Gruppo di oltre 9 persone · 20–30 € a persona', en: 'Weekend · Group of over 9 · €20–30 per person' },
  },
  {
    name: 'Betti Gramigna', rating: 5, contributions: 7, scores: [5, 5, 5], pizza: true,
    excerpt: { it: 'Pizze e impasti ottimi, qualità/prezzo notevole', en: 'Excellent pizzas and dough, outstanding value for money' },
  },
  {
    name: 'Сергей Варфоломеев', rating: 5, scores: [5, 5, 5],
    note: { it: 'Ambiente tranquillo, con molti posti auto disponibili.', en: 'Quiet setting with plenty of parking.' },
  },
  {
    name: 'Fornasa Cinzia', rating: 4, contributions: 4, scores: [5, 5, 2],
    note: { it: 'Cena', en: 'Dinner' },
  },
  {
    name: 'Elisa Dalla Grana', rating: 5, guide: true, contributions: 29, scores: [5, 5, 4],
    excerpt: { it: 'Cibo ottimo', en: 'Excellent food' },
    note: { it: 'Consumazione sul posto · 10–20 € a persona', en: 'Dine-in · €10–20 per person' },
  },
  { name: 'Nicolò Meggiolaro', rating: 5, scores: [5, 4, 4] },
  {
    name: 'fimi', rating: 3, guide: true, contributions: 105, scores: [4, 3, 4], pizza: true,
    excerpt: { it: 'Il locale è accogliente e perfetto per una cena informale in compagnia.', en: 'The restaurant is welcoming and perfect for a casual dinner with friends.' },
  },
  {
    name: 'beppe vereco', rating: 5, guide: true, contributions: 62, scores: [5, 5, 5], pizza: true,
    excerpt: { it: 'ottimo rapporto qualità prezzo', en: 'Great value for money' },
  },
  { name: 'Mauro Lovato', rating: 3, guide: true, contributions: 285, scores: [4, 4, 4] },
  { name: 'Badr Lachgar', rating: 5, contributions: 2 },
];
