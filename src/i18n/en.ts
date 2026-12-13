/**
 * i18n/en.ts — English translation strings.
 *
 * Shared English UI strings used by the /en static route tree.
 */

import type { Translation } from './types';

export const en: Translation = {
  site: {
    name:        'ODOOYO',
    tagline:     'The Complete Business Management System',
    description: 'An independent, customizable ERP platform built on Odoo Community 19, enhanced with advanced accounting, dynamic reporting, and optimized business workflows.',
    locale:      'en_US',
    dir:         'ltr',
    lang:        'en',
  },

  nav: {
    solutions:   'Solutions',
    industries:  'Industries',
    about:       'About',
    whyUs:       'Why Us',
    howItWorks:  'How It Works',
    comparison:  'Comparison',
    faq:         'FAQ',
    contact:     'Contact',
    requestDemo: 'Request Demo',
    switchLang:  'العربية',

    modules: {
      accounting:   'Accounting',
      sales:        'Sales',
      purchase:     'Purchase',
      inventory:    'Inventory',
      pos:          'Point of Sale',
      hr:           'Human Resources',
      manufacturing:'Manufacturing',
      projects:     'Projects',
      reporting:    'Reporting',
    },

    industryMenu: {
      retail:      'Retail',
      trading:     'Trading Companies',
      hotels:      'Hotels',
      services:    'Service Companies',
      multiBranch: 'Multi-branch Companies',
    },
  },

  footer: {
    description: 'An independent ERP platform built on the trusted Odoo Community 19 open-source base, enhanced with specialized business modules.',
    columns: {
      solutions:  'Solutions',
      industries: 'Industries',
      company:    'Company',
      legal:      'Legal',
    },
    links: {
      accounting:   'Accounting',
      sales:        'Sales',
      purchase:     'Purchase',
      inventory:    'Inventory',
      pos:          'Point of Sale',
      hr:           'Human Resources',
      manufacturing:'Manufacturing',
      projects:     'Projects',
      reporting:    'Reporting',
      retail:      'Retail',
      trading:     'Trading Companies',
      hotels:      'Hotels',
      services:    'Service Companies',
      multiBranch: 'Multi-branch',
      about:      'About',
      whyUs:      'Why Us',
      howItWorks: 'How It Works',
      comparison: 'Comparison',
      faq:        'FAQ',
      contact:    'Contact',
      demo:       'Request Demo',
      privacy:    'Privacy Policy',
      terms:      'Terms & Conditions',
    },
    contact: {
      email:          'software196388@gmail.com',
      whatsapp:       '967737283328',
      whatsappDisplay:'WhatsApp: +967 737 283 328',
    },
    copyright: '© {year} ODOOYO. All rights reserved.',
    builtWith:  'Built on Odoo Community 19',
  },

  common: {
    requestDemo:      'Request a Demo',
    requestDemoFree:  'Request a Free Demo',
    learnMore:        'Learn More',
    contactUs:        'Contact Us',
    viewAll:          'View All',
    getStarted:       'Get Started',
    keyFeatures:      'Key Features',
    useCases:         'Use Cases',
    targetAudience:   'Who Is This For',
    backToSolutions:  'Back to Solutions',
    backToIndustries: 'Back to Industries',
    placeholder:      '[Coming Soon]',
    modulesTitle:     'Our Modules',
    industriesTitle:  'Industries We Serve',
  },

  demo: {
    pageTitle:         'Request a Demo',
    pageSubtitle:      'Send us your request and we will contact you within 24 hours to schedule a suitable demo session.',
    formName:          'Full Name',
    formEmail:         'Email Address',
    formPhone:         'Phone Number',
    formCompany:       'Company Name',
    formMessage:       'What are your needs?',
    formSubmit:        'Send Request',
    orContactVia:      'Or contact us directly via',
    whatsappCTA:       'WhatsApp',
    emailCTA:          'Email',
    namePlaceholder:   'Enter your full name',
    emailPlaceholder:  'example@company.com',
    phonePlaceholder:  '+967 737 283 328',
    companyPlaceholder:'Your company name',
    messagePlaceholder:'Briefly describe your industry and key requirements...',
  },
};
