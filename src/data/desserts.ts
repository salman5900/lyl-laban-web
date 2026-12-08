import heroSalankatiyaCutout from '@plates/hero-cup.webp';
import { assetUrl } from '@/lib/assetUrl';

export type DessertSeriesSlug =
  | 'salankatiya'
  | 'louah'
  | 'koshari'
  | 'fazea'
  | 'hebba-cake';

export interface HeroFlagship {
  id: string;
  seriesSlug: DessertSeriesSlug;
  seriesName: string;
  variantName: string;
  priceInr: number;
  image: string;
  alt: string;
  accentNote: string;
}

export interface FlavorVariant {
  id: string;
  name: string;
  toppingNotes: string;
  image: string;
  badge?: string;
}

export interface DessertSeries {
  id: DessertSeriesSlug;
  name: string;
  priceInr: number;
  shortTag: string;
  baseFormat: string;
  description: string;
  variants: FlavorVariant[];
}

export interface SignatureTreat {
  id: string;
  name: string;
  priceInr: number;
  description: string;
  tastingNotes: string;
  image: string;
}

export const HERO_FLAGSHIPS: HeroFlagship[] = [
  {
    id: 'flagship-salankatiya',
    seriesSlug: 'salankatiya',
    seriesName: 'SALANKATIYA',
    variantName: 'PISTACHIO LOTUS',
    priceInr: 399,
    image: heroSalankatiyaCutout,
    alt: 'Lyl Laban Salankatiya Pistachio Lotus cup topped with whole caramelized Lotus Biscoff biscuit, hazelnut chocolate sphere, and crushed pistachios',
    accentNote: 'Silky Kashta cream bowl, Biscoff crunch & green pistachio',
  },
  {
    id: 'flagship-louah',
    seriesSlug: 'louah',
    seriesName: 'LOUAH',
    variantName: 'NUTELLA PISTACHIO',
    priceInr: 410,
    image: assetUrl('assets/hero/hero-louah.webp'),
    alt: 'Lyl Laban Louah Nutella Pistachio cup topped with glossy hazelnut cocoa spread, crushed pistachios, and fresh strawberries',
    accentNote: 'Dual Nutella & pistachio cream crowned with fresh strawberries',
  },
  {
    id: 'flagship-fazea',
    seriesSlug: 'fazea',
    seriesName: 'FAZEA',
    variantName: 'CHOCOLA CAKE',
    priceInr: 400,
    image: assetUrl('assets/hero/hero-fazea.webp'),
    alt: 'Lyl Laban Fazea Chocola Cake layered Belgian chocolate sponge and Kashta milk cream in signature royal-blue box',
    accentNote: 'Milk-soaked chocolate sponge, Kashta wave & dark crunch flakes',
  },
  {
    id: 'flagship-hebba-cake',
    seriesSlug: 'hebba-cake',
    seriesName: 'HEBBA CAKE',
    variantName: 'PISTA',
    priceInr: 390,
    image: assetUrl('assets/hero/hero-hebba.webp'),
    alt: 'Lyl Laban Hebba Cake Pista chilled square dessert tin showing cocoa sponge, white Kashta layer, and glossy green pistachio glaze',
    accentNote: 'Chilled triple-layer tin finished with roasted Sicilian pistachio',
  },
];

export const DESSERT_SERIES: DessertSeries[] = [
  {
    id: 'salankatiya',
    name: 'Salankatiya',
    priceInr: 399,
    shortTag: 'Cairo Milk Cream Bowl',
    baseFormat: 'Milk-soaked sponge, signature simmered Kashta, and dual roasted nut & cocoa pours',
    description:
      'Our benchmark Cairo bowl built on cool, slow-simmered Kashta cream and tender milk cake soaked to order before generous dual toppings.',
    variants: [
      {
        id: 'salankatiya-pistachio-lotus',
        name: 'Pistachio Lotus',
        toppingNotes: 'Emerald pistachio glaze, crushed green kernels, caramelized Biscoff cream & whole Lotus biscuit.',
        image: assetUrl('assets/desserts/salankatiya-pistachio-lotus.webp'),
        badge: 'Hero Favorite',
      },
      {
        id: 'salankatiya-trio',
        name: 'Trio',
        toppingNotes: 'Three distinct pours side by side: roasted pistachio cream, milky Kinder hazelnut, and rich Nutella.',
        image: assetUrl('assets/desserts/variant-pistachio-cream.webp'),
      },
      {
        id: 'salankatiya-kinder-nutella',
        name: 'Kinder Nutella',
        toppingNotes: 'Silky white chocolate hazelnut drizzle paired with deep dark Nutella swirl over chilled Kashta.',
        image: assetUrl('assets/desserts/variant-kinder-nutella.webp'),
      },
      {
        id: 'salankatiya-pistachio-nutella',
        name: 'Pistachio Nutella',
        toppingNotes: 'Half vibrant Sicilian pistachio butter, half glossy chocolate-hazelnut cream.',
        image: assetUrl('assets/desserts/variant-chocolate-hazelnut.webp'),
      },
    ],
  },
  {
    id: 'louah',
    name: 'Louah',
    priceInr: 410,
    shortTag: 'Strawberry & Kashta Bowl',
    baseFormat: 'Whipped Kashta base finished with fresh sliced strawberries and rich nut spreads',
    description:
      'Bright ruby strawberries cut cleanly across decadent Kashta and nutty sauces for our richest spoon-by-spoon contrast.',
    variants: [
      {
        id: 'louah-nutella-pistachio',
        name: 'Nutella Pistachio',
        toppingNotes: 'Balanced halves of hazelnut Nutella and emerald pistachio studded with fresh strawberries.',
        image: assetUrl('assets/desserts/louah-nutella-pistachio.webp'),
        badge: 'Hero Favorite',
      },
      {
        id: 'louah-pistachio-lotus',
        name: 'Pistachio Lotus',
        toppingNotes: 'Crushed roasted pistachios, caramelized Lotus Biscoff crumble & whole biscuit.',
        image: assetUrl('assets/desserts/variant-chocolate-hazelnut.webp'),
      },
      {
        id: 'louah-chocolate-kinder',
        name: 'Chocolate Kinder',
        toppingNotes: 'Milky hazelnut Kinder ribbon layered over dark cocoa pour and sliced berries.',
        image: assetUrl('assets/desserts/variant-kinder-nutella.webp'),
      },
      {
        id: 'louah-nutella-pistachio-kinder',
        name: 'Nutella Pistachio Kinder',
        toppingNotes: 'All three signature sauces topped with ruby strawberries and pistachio dust.',
        image: assetUrl('assets/story/story-viral-bowls.webp'),
      },
    ],
  },
  {
    id: 'koshari',
    name: 'Koshari',
    priceInr: 399,
    shortTag: 'Crisp Kunafa Layered Bowl',
    baseFormat: 'Warm toasted golden kunafa threads layered over sweet rice-milk pudding and Kashta',
    description:
      'Egypt’s playful sweet reimagining of iconic street Koshari: crisp golden pastry ribbons tucked under cool Kashta and warm chocolate sauces.',
    variants: [
      {
        id: 'koshari-trio',
        name: 'Trio',
        toppingNotes: 'Toasted kunafa base under parallel ribbons of pistachio, white Kinder, and Nutella.',
        image: assetUrl('assets/story/story-viral-bowls.webp'),
        badge: 'Crunch Classic',
      },
      {
        id: 'koshari-kinder-nutella',
        name: 'Kinder Nutella',
        toppingNotes: 'Warm hazelnut chocolate drizzle soaking into golden kunafa and cool Kashta.',
        image: assetUrl('assets/desserts/variant-kinder-nutella.webp'),
      },
      {
        id: 'koshari-pistachio-lotus',
        name: 'Pistachio Lotus',
        toppingNotes: 'Spiced caramelized Biscoff butter and crushed green pistachios over kunafa crunch.',
        image: assetUrl('assets/desserts/salankatiya-pistachio-lotus.webp'),
      },
      {
        id: 'koshari-pistachio-nutella',
        name: 'Pistachio Nutella',
        toppingNotes: 'Creamy roasted pistachio meet dark cocoa glaze over golden pastry strands.',
        image: assetUrl('assets/desserts/variant-pistachio-cream.webp'),
      },
    ],
  },
  {
    id: 'fazea',
    name: 'Fazea',
    priceInr: 400,
    shortTag: 'Chilled Crunch Milk Cake',
    baseFormat: 'Signature rectangular sponge cake tray soaked in fresh milk and layered with Kashta',
    description:
      'Built for dramatic spoon-pulls: cold milk-drenched cocoa sponge, generous Kashta cloud, and a crackling chocolate flake top.',
    variants: [
      {
        id: 'fazea-chocola-cake',
        name: 'Fazea Chocola Cake',
        toppingNotes: 'Overflowing Belgian chocolate ganache waterfall topped with crispy cocoa feuilletine flakes.',
        image: assetUrl('assets/desserts/fazea-chocola-cake.webp'),
        badge: 'Signature Tin',
      },
    ],
  },
  {
    id: 'hebba-cake',
    name: 'Hebba Cake',
    priceInr: 390,
    shortTag: 'Square Layered Cream Tin',
    baseFormat: 'Precision-layered chilled square tin combining dark sponge, Kashta cream & nut ganache',
    description:
      'Clean geometric layers engineered for pure spoonable symmetry—light sponge beneath silky Kashta and single-origin toppings.',
    variants: [
      {
        id: 'hebba-pista',
        name: 'Pista',
        toppingNotes: 'Lush green Sicilian pistachio ganache blanket scattered with roasted chopped pistachios.',
        image: assetUrl('assets/desserts/hebba-pista.webp'),
        badge: 'Hero Favorite',
      },
      {
        id: 'hebba-kinder',
        name: 'Kinder',
        toppingNotes: 'Sweet milky hazelnut cream crown with toasted wafer and chocolate curls.',
        image: assetUrl('assets/desserts/variant-chocolate-hazelnut.webp'),
      },
      {
        id: 'hebba-chocolate',
        name: 'Chocolate',
        toppingNotes: 'Deep dark cocoa cream layer topped with crunchy roasted hazelnut nibs.',
        image: assetUrl('assets/desserts/hebba-chocolate.webp'),
      },
    ],
  },
];

export const SIGNATURE_TREATS: SignatureTreat[] = [
  {
    id: 'treat-kabsa',
    name: 'Kabsa',
    priceInr: 399,
    description: 'Rich golden-layered cake cup marrying spiced milk sponge, Kashta cream, and deep cocoa dusting.',
    tastingNotes: 'Velvety cocoa finish · Balanced sweetness',
    image: assetUrl('assets/desserts/treat-kabsa.webp'),
  },
  {
    id: 'treat-lazy-cat',
    name: 'Lazy Cat',
    priceInr: 299,
    description: 'Chilled biscuit-fudge bar layered under thick Kashta milk mousse and dark Dutch cocoa.',
    tastingNotes: 'Fudge biscuit crunch · Light entry price',
    image: assetUrl('assets/desserts/treat-lazy-cat.webp'),
  },
  {
    id: 'treat-cheese-bomb',
    name: 'Cheese Bomb',
    priceInr: 350,
    description: 'Golden crisp kunafa-and-cheese pastry shell drenched in caramel and chocolate ribbons.',
    tastingNotes: 'Savory-sweet cream cheese · Golden crunch',
    image: assetUrl('assets/desserts/treat-cheese-bomb.webp'),
  },
  {
    id: 'treat-creme-de-la-creme',
    name: 'Creme De La Creme',
    priceInr: 390,
    description: 'Silky layered Kashta pudding cup finished with fresh strawberries and berry glaze.',
    tastingNotes: 'Fresh strawberry brightness · Ultra smooth',
    image: assetUrl('assets/desserts/treat-creme-de-la-creme.webp'),
  },
];
