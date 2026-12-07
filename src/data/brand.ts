/**
 * Centralized brand and MVP placeholder configuration for Lyl Laban.
 * Replace any placeholder values marked below before connecting live store channels.
 */

export interface BrandBranch {
  id: string;
  city: string;
  title: string;
  address: string;
  hours: string;
  statusLabel: string;
  isPlaceholder: boolean;
}

export interface DeliveryPartnerLink {
  id: 'swiggy' | 'zomato' | 'whatsapp';
  label: string;
  url: string;
  note: string;
  isPlaceholder: boolean;
}

export const BRAND = {
  name: 'Lyl Laban',
  tagline: "Egypt's Milk, Crafted Fresh",
  currencySymbol: '₹',
  fssaiPromise: '100% VEG · FRESH DAILY',

  // Editable MVP contact placeholders — replace with verified production endpoints
  whatsappNumberE164: '919876543210', // Placeholder number
  whatsappDisplay: '+91 98765 43210 (MVP Placeholder)',
  email: 'hello@lyllaban.example', // Placeholder email
  instagramHandle: '@lyllaban.india (MVP Placeholder)',
  instagramUrl: 'https://instagram.com',

  branches: [
    {
      id: 'flagship-preview',
      city: 'India Flagship (Opening Soon)',
      title: 'Lyl Laban Dessert Kitchen',
      address: 'Flagship kitchen street address & pin code announced ahead of launch',
      hours: '12:00 PM – 1:00 AM Daily (Preview Hours)',
      statusLabel: 'Store Launch Details Pending',
      isPlaceholder: true,
    },
  ] satisfies BrandBranch[],

  deliveryPartners: [
    {
      id: 'whatsapp',
      label: 'WhatsApp Direct Inquiry',
      url: 'https://wa.me/919876543210',
      note: 'Direct order & event inquiry concierge',
      isPlaceholder: true,
    },
    {
      id: 'swiggy',
      label: 'Swiggy Storefront',
      url: 'https://www.swiggy.com',
      note: 'Live delivery storefront activates at store launch',
      isPlaceholder: true,
    },
    {
      id: 'zomato',
      label: 'Zomato Storefront',
      url: 'https://www.zomato.com',
      note: 'Live delivery storefront activates at store launch',
      isPlaceholder: true,
    },
  ] satisfies DeliveryPartnerLink[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND.whatsappNumberE164}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
