/**
 * Preview Juices & Thick Shakes starter catalog.
 * Marked explicitly as replaceable MVP copy and pricing until store beverage list is finalized.
 */

import { assetUrl } from '@/lib/assetUrl';

export type JuiceCategory = 'Cream Shakes' | 'Fruit Coolers' | 'Nut & Cocoa';

export interface Juice {
  id: string;
  name: string;
  category: JuiceCategory;
  priceInr: number;
  isPreview: true;
  description: string;
  highlightNote: string;
  image: string;
}

export const JUICE_CATEGORIES: Array<'All' | JuiceCategory> = [
  'All',
  'Cream Shakes',
  'Fruit Coolers',
  'Nut & Cocoa',
];

export const JUICES_MENU: Juice[] = [
  {
    id: 'pistachio-kashta-shake',
    name: 'Pistachio Kashta Shake',
    category: 'Cream Shakes',
    priceInr: 260,
    isPreview: true,
    description: 'Chilled whole milk spun thick with roasted green pistachio butter and a spoonful of fresh Kashta.',
    highlightNote: 'Thick Egyptian Shake · 100% Veg',
    image: assetUrl('assets/juices/pistachio-kashta-shake.webp'),
  },
  {
    id: 'mango-cream-smoothie',
    name: 'Egyptian Mango Cream',
    category: 'Fruit Coolers',
    priceInr: 240,
    isPreview: true,
    description: 'Alphonso-inspired golden mango purée layered gently with cold sweet milk and velvety Kashta cap.',
    highlightNote: 'Sun-Ripened Fruit · No Ice Dilution',
    image: assetUrl('assets/juices/mango-cream-smoothie.webp'),
  },
  {
    id: 'avocado-honey-blend',
    name: 'Avocado & Honey Blend',
    category: 'Fruit Coolers',
    priceInr: 280,
    isPreview: true,
    description: 'Cairo cafe classic: ripe butter avocado whipped silky with chilled milk, blossom honey, and crushed nuts.',
    highlightNote: 'Cairo Classic · Naturally Rich',
    image: assetUrl('assets/juices/avocado-honey-blend.webp'),
  },
  {
    id: 'nutella-frappe',
    name: 'Nutella Hazelnut Frappe',
    category: 'Nut & Cocoa',
    priceInr: 270,
    isPreview: true,
    description: 'Rich roasted hazelnut cocoa blended icy-smooth with milk cream and finished with dark cocoa swirl.',
    highlightNote: 'Cocoa Favorite · Thick Texture',
    image: assetUrl('assets/juices/nutella-frappe.webp'),
  },
  {
    id: 'lotus-biscoff-shake',
    name: 'Lotus Biscoff Shake',
    category: 'Cream Shakes',
    priceInr: 270,
    isPreview: true,
    description: 'Caramelized Biscoff cookie butter whirled with cold cream milk and toasted speculoos crumbs.',
    highlightNote: 'Spiced Caramel · Biscoff Rim',
    image: assetUrl('assets/juices/lotus-biscoff-shake.webp'),
  },
  {
    id: 'strawberry-kashta-cooler',
    name: 'Strawberry Kashta Cooler',
    category: 'Fruit Coolers',
    priceInr: 250,
    isPreview: true,
    description: 'Crushed chilled strawberries folded into cold dairy cream for a bright berry balance.',
    highlightNote: 'Fresh Berry Swirl · Chilled',
    image: assetUrl('assets/juices/strawberry-kashta-cooler.webp'),
  },
  {
    id: 'royal-dates-almond',
    name: 'Royal Dates & Almond Milk',
    category: 'Nut & Cocoa',
    priceInr: 260,
    isPreview: true,
    description: 'Soft caramel Medjool dates blended slowly with toasted almonds and lightly cardamom-scented chilled milk.',
    highlightNote: 'Naturally Sweet · Roasted Almond',
    image: assetUrl('assets/juices/royal-dates-almond.webp'),
  },
];
