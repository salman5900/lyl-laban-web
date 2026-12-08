import { assetUrl } from '@/lib/assetUrl';

export interface StoryCard {
  id: string;
  numeral: string;
  title: string;
  summary: string;
  detailPoints: string[];
  surface: 'cocoa' | 'royal' | 'cream' | 'espresso';
  image: string;
  imageAlt: string;
  showVegMark?: boolean;
}

export const STORY_CARDS: StoryCard[] = [
  {
    id: 'real-kashta-craft',
    numeral: '01',
    title: 'REAL KASHTA CRAFT',
    summary:
      'Every bowl starts with real milk simmered low and slow into velvety Egyptian Kashta clotted cream—never synthetic stabilizers or airy powder mixes.',
    detailPoints: [
      'Slow-reduced fresh dairy base',
      'Dense, cool cream mouthfeel',
      'Balanced sweetness that lets nuts shine',
    ],
    surface: 'cocoa',
    image: assetUrl('assets/story/story-kashta.webp'),
    imageAlt: 'Warm brushed-brass spoon ladling thick fresh Egyptian Kashta cream into a ceramic bowl beside pistachios',
  },
  {
    id: 'the-viral-bowls',
    numeral: '02',
    title: 'THE VIRAL BOWLS',
    summary:
      'From Salankatiya to strawberry-topped Louah and crispy kunafa Koshari, every cup is layered right before handoff so cold cream meets warm drizzle.',
    detailPoints: [
      'Salankatiya, Louah & sweet Koshari',
      'Sicilian pistachio, Nutella & Lotus Biscoff',
      'Signature royal-blue Lyl Laban tubs',
    ],
    surface: 'royal',
    image: assetUrl('assets/story/story-viral-bowls.webp'),
    imageAlt: 'Lyl Laban Salankatiya and Louah bowls in signature navy tubs on Milk Cream stone',
  },
  {
    id: 'crunch-meets-cream',
    numeral: '03',
    title: 'CRUNCH MEETS CREAM',
    summary:
      'Our chilled Fazea and Hebba Cake tins stack milk-soaked sponge beneath Kashta waves and crackling Belgian chocolate or glossy green pistachio.',
    detailPoints: [
      'Fazea Chocola Cake in chilled trays',
      'Hebba Cake in Pista, Kinder & Chocolate',
      'Sharp crackle over cloud-soft sponge',
    ],
    surface: 'cream',
    image: assetUrl('assets/story/story-cakes.webp'),
    imageAlt: 'Silver dessert spoon cutting through layered Fazea chocolate crunch cake and pistachio Hebba cake tin',
  },
  {
    id: 'veg-made-daily',
    numeral: '04',
    title: '100% VEG, MADE DAILY',
    summary:
      'Born in Cairo’s late-night dessert ritual and crafted 100% vegetarian for India—prepared fresh each day with zero egg and zero shortcuts.',
    detailPoints: [
      '100% vegetarian dairy kitchen',
      'Eggless chilled sponges & puddings',
      'Fresh-chopped toppings every shift',
    ],
    surface: 'espresso',
    image: assetUrl('assets/story/story-daily.webp'),
    imageAlt: 'Chilled glass milk carafe surrounded by brass bowls of pistachios, strawberries, lotus crumbs, and fresh Kashta cream',
    showVegMark: true,
  },
];
