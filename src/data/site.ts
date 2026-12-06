export type PricingMode = 'starting-from' | 'quote-only';

export interface SocialLink {
  id: 'linkedin' | 'instagram' | 'youtube' | 'x' | 'github';
  label: string;
  href: string;
  enabled: boolean; // [DECIDE] Toggle which channels to display before launch
}

export const SITE = {
  name: 'TechnSyntax',
  domain: 'technsyntax.site',
  url: 'https://technsyntax.site',
  email: 'info@technsyntax.site',
  whatsapp: {
    display: '+91 93090 11037',
    number: '919309011037',
    prefill: 'Hi TechnSyntax, I would like to discuss an AI project.',
    get href() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.prefill)}`;
    },
  },
  // [DECIDE] Choose 'starting-from' or 'quote-only'
  pricingMode: 'starting-from' as PricingMode,
  // [DECIDE] Update with your Cal.com or Calendly link before launch
  bookingUrl: 'https://cal.com/technsyntax/free-call',
  bookingConfigured: false,
  // [DECIDE] Whether to show address/hours; default is online worldwide
  locationAndHours: {
    showPhysicalAddress: false,
    locationLabel: 'Online, serving clients worldwide',
    hoursLabel: 'Mon–Fri, 10:00–19:00 IST (async inquiries anytime)',
  },
  // [DECIDE] Toggle enabled: true/false and fill real profile URLs
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/company/technsyntax', enabled: true },
    { id: 'x', label: 'X', href: 'https://x.com/technsyntax', enabled: true },
    { id: 'youtube', label: 'YouTube', href: 'https://youtube.com/@technsyntax', enabled: true },
    { id: 'github', label: 'GitHub', href: 'https://github.com/technsyntax', enabled: true },
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/technsyntax', enabled: false },
  ] satisfies SocialLink[],
  // Brand assets — swap to .svg files when final SVGs are supplied
  assets: {
    logoWithBg: '/brand/technsyntax-logo.png',
    logoTransparent: '/brand/technsyntax-logo.png',
    favicon: '/favicon.png',
  },
  defaultLocale: 'en' as const,
  supportedLocales: ['en'] as const, // Structured so 'hi' can be added later
};
