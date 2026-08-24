import { ProductCategory } from '@/lib/types';

export const siteConfig = {
  name: 'TerraHound',
  tagline: 'Gear for Treasure Hunters',
  description: 'Premium gear and accessories for metal detecting enthusiasts. Finds pouches, digging tools, detector bags, and field accessories built for the hunt.',
  url: 'https://terrahound.com',
  email: 'support@terrahound.com',
  phone: '[PHONE]',
  company: '[COMPANY LEGAL NAME]',
  address: '[REGISTERED ADDRESS, DE, USA]',
  freeShippingThreshold: 50,
  social: [],
};

export const productCategories: ProductCategory[] = [
  {
    slug: 'finds-pouches',
    name: 'Finds Pouches',
    shortName: 'Pouches',
    description: 'Durable waist pouches designed to hold your discoveries while keeping trash separate. Built for all-day comfort in the field.',
    icon: 'Package',
  },
  {
    slug: 'digging-tool-pouches',
    name: 'Digging Tool Pouches',
    shortName: 'Tool Pouches',
    description: 'Heavy-duty holsters and sheaths for your diggers and shovels. Quick-draw access when every second counts.',
    icon: 'Wrench',
  },
  {
    slug: 'detector-carry-bags',
    name: 'Detector Carry Bags',
    shortName: 'Carry Bags',
    description: 'Padded travel bags and cases to protect your detector on the road. Reinforced construction for rugged transport.',
    icon: 'Briefcase',
  },
  {
    slug: 'pinpointer-holsters',
    name: 'Pinpointer Holsters',
    shortName: 'Holsters',
    description: 'Secure holsters and mounts that keep your pinpointer within reach. Never fumble for your probe again.',
    icon: 'Crosshair',
  },
  {
    slug: 'cleaning-care',
    name: 'Cleaning & Care',
    shortName: 'Cleaning',
    description: 'Coil covers, cleaning brushes, and care kits to maintain your gear. Protect your investment season after season.',
    icon: 'Sparkles',
  },
  {
    slug: 'field-accessories',
    name: 'Field Accessories',
    shortName: 'Field Gear',
    description: 'Knee pads, field notebooks, finds boxes, and organizers. Everything else you need for a productive hunt.',
    icon: 'Backpack',
  },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
];

export const policyLinks = [
  { label: 'Shipping Policy', href: '/policies/shipping' },
  { label: 'Returns Policy', href: '/policies/returns' },
  { label: 'Refund Policy', href: '/policies/refunds' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Terms of Service', href: '/policies/terms' },
  { label: 'Warranty Policy', href: '/policies/warranty' },
  { label: 'Cookie Policy', href: '/policies/cookie' },
  { label: 'Prop 65 Warning', href: '/policies/prop65' },
  { label: 'Accessibility', href: '/policies/accessibility' },
];
