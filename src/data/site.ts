export type PricingMode = 'starting-from' | 'quote-only';

export interface SocialLink {
  id: 'facebook' | 'instagram' | 'x' | 'linkedin' | 'youtube' | 'github';
  label: string;
  handle: string;
  href: string;
  enabled: boolean;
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
  locationAndHours: {
    showPhysicalAddress: false,
    locationLabel: 'Online, serving clients worldwide',
    hoursLabel: 'Mon–Fri, 10:00–19:00 IST (AI assistant 24/7)',
  },
  // Verified social profiles (checked live against Facebook, Instagram, X, LinkedIn, YouTube, GitHub)
  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'TechnSyntax',
      href: 'https://www.facebook.com/TechnSyntax',
      enabled: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: 'TechnSyntax',
      href: 'https://www.instagram.com/TechnSyntax',
      enabled: true,
    },
    {
      id: 'x',
      label: 'X',
      handle: '@TheTechnSyntax',
      href: 'https://x.com/TheTechnSyntax',
      enabled: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'technsyntax',
      href: 'https://www.linkedin.com/company/technsyntax',
      enabled: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@TechnSyntax',
      href: 'https://www.youtube.com/@TechnSyntax',
      enabled: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'akdebugger',
      href: 'https://github.com/akdebugger',
      enabled: true,
    },
  ] satisfies SocialLink[],
  assets: {
    logoWithBg: '/brand/technsyntax-logo.png',
    logoTransparent: '/brand/technsyntax-logo.png',
    favicon: '/favicon.png',
  },
  defaultLocale: 'en' as const,
  supportedLocales: ['en'] as const,
};
