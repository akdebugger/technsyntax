export type Locale = 'en';

export const UI_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    nav: [
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Training', href: '/training' },
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
    ],
    bookCallCta: 'Book a free call',
    whatsappLabel: 'Message us on WhatsApp',
    themeToggleLabel: 'Switch color theme',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    footerTagline:
      'We design and build practical AI automations, agents, and workflows that save time, capture more leads, and lower operating costs.',
    footerColumns: {
      explore: 'Explore',
      services: 'Services',
      contact: 'Contact',
      legal: 'Legal',
    },
    footerServices: [
      { label: 'AI Audit and Roadmap', href: '/services/ai-audit-and-roadmap' },
      { label: 'Workflow Automation', href: '/services/workflow-automation' },
      { label: 'Custom AI Apps and Agents', href: '/services/custom-ai-apps-and-agents' },
      { label: 'Multi-Agent Systems', href: '/services/multi-agent-systems' },
      { label: 'Ongoing AI Care', href: '/services/ongoing-ai-care' },
      { label: 'Training and Workshops', href: '/services/training-and-workshops' },
    ],
    footerLegal: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Notice', href: '/cookies' },
    ],
    ownershipNote: 'You own your data and the final system we build for you.',
  },
} as const;

export function getUiCopy(locale: Locale = 'en') {
  return UI_COPY[locale] ?? UI_COPY.en;
}
