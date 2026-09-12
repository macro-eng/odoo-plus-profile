/**
 * i18n/ar.ts — Arabic (Modern Standard Arabic) translation strings.
 *
 * [BRAND_NAME] placeholder: currently set to "أودو ERP".
 * Replace globally once the final product name is decided.
 *
 * Contact placeholders: replace demo@example.com and +966-XXX-XXXX
 * with real values before going live.
 */

import type { Translation } from './types';

export const ar: Translation = {
  // ── Site ───────────────────────────────────────────────────
  site: {
    name:        'أودو ERP',          // [BRAND_NAME]
    tagline:     'نظام إدارة الأعمال المتكامل',
    description: 'منصة ERP مستقلة ومخصصة مبنية على Odoo Community 19، مُعززة بوحدات محاسبة متقدمة وتقارير ديناميكية وسير عمل أعمال محسّن لمختلف القطاعات.',
    locale:      'ar_SA',
    dir:         'rtl',
    lang:        'ar',
  },

  // ── Navigation ─────────────────────────────────────────────
  nav: {
    solutions:   'الحلول',
    industries:  'القطاعات',
    about:       'من نحن',
    whyUs:       'لماذا نحن',
    howItWorks:  'كيف يعمل',
    comparison:  'المقارنة',
    faq:         'الأسئلة الشائعة',
    contact:     'تواصل معنا',
    requestDemo: 'اطلب عرضاً',
    switchLang:  'English',

    modules: {
      accounting:   'المحاسبة',
      sales:        'المبيعات',
      purchase:     'المشتريات',
      inventory:    'المخزون',
      pos:          'نقطة البيع',
      hr:           'الموارد البشرية',
      manufacturing:'التصنيع',
      projects:     'المشاريع',
      reporting:    'التقارير',
    },

    industryMenu: {
      retail:      'التجزئة',
      trading:     'شركات التجارة',
      hotels:      'الفنادق',
      services:    'شركات الخدمات',
      multiBranch: 'الشركات متعددة الفروع',
    },
  },

  // ── Footer ─────────────────────────────────────────────────
  footer: {
    description: 'منصة ERP مستقلة مبنية على قاعدة Odoo Community 19 المفتوحة المصدر، مُطوَّرة بوحدات تجارية متخصصة لتلبية احتياجات الأعمال في المنطقة.',
    columns: {
      solutions:  'الحلول',
      industries: 'القطاعات',
      company:    'الشركة',
      legal:      'قانوني',
    },
    links: {
      // solutions
      accounting:   'المحاسبة',
      sales:        'المبيعات',
      purchase:     'المشتريات',
      inventory:    'المخزون',
      pos:          'نقطة البيع',
      hr:           'الموارد البشرية',
      manufacturing:'التصنيع',
      projects:     'المشاريع',
      reporting:    'التقارير',
      // industries
      retail:      'التجزئة',
      trading:     'شركات التجارة',
      hotels:      'الفنادق',
      services:    'شركات الخدمات',
      multiBranch: 'متعددة الفروع',
      // company
      about:      'من نحن',
      whyUs:      'لماذا نحن',
      howItWorks: 'كيف يعمل',
      comparison: 'المقارنة',
      faq:        'الأسئلة الشائعة',
      contact:    'تواصل معنا',
      demo:       'اطلب عرضاً',
      // legal
      privacy:    'سياسة الخصوصية',
      terms:      'الشروط والأحكام',
    },
    contact: {
      email:          'software196388@gmail.com',
      whatsapp:       '+967737283328',
      whatsappDisplay:'واتساب: +967 737 283 328',
    },
    copyright: '© {year} أودو ERP. جميع الحقوق محفوظة.',
    builtWith:  'مبني على Odoo Community 19',
  },

  // ── Common UI strings ──────────────────────────────────────
  common: {
    requestDemo:      'اطلب عرضاً تجريبياً',
    requestDemoFree:  'اطلب عرضاً تجريبياً مجانياً',
    learnMore:        'اعرف أكثر',
    contactUs:        'تواصل معنا',
    viewAll:          'عرض الكل',
    getStarted:       'ابدأ الآن',
    keyFeatures:      'المميزات الرئيسية',
    useCases:         'حالات الاستخدام',
    targetAudience:   'الجمهور المستهدف',
    backToSolutions:  'العودة إلى الحلول',
    backToIndustries: 'العودة إلى القطاعات',
    placeholder:      '[سيُضاف قريباً]',
    modulesTitle:     'وحداتنا',
    industriesTitle:  'القطاعات التي نخدمها',
  },

  // ── Demo / Contact form strings ───────────────────────────
  demo: {
    pageTitle:         'اطلب عرضاً تجريبياً',
    pageSubtitle:      'أرسل لنا طلبك وسنتواصل معك خلال 24 ساعة لتحديد موعد العرض المناسب.',
    formName:          'الاسم الكامل',
    formEmail:         'البريد الإلكتروني',
    formPhone:         'رقم الهاتف',
    formCompany:       'اسم الشركة',
    formMessage:       'ما هي احتياجاتك؟',
    formSubmit:        'إرسال الطلب',
    orContactVia:      'أو تواصل معنا مباشرة عبر',
    whatsappCTA:       'واتساب',
    emailCTA:          'البريد الإلكتروني',
    namePlaceholder:   'أدخل اسمك الكامل',
    emailPlaceholder:  'example@company.com',
    phonePlaceholder:  '+967-XXX-XXXX',
    companyPlaceholder:'اسم شركتك',
    messagePlaceholder:'اذكر باختصار القطاع الذي تعمل فيه وأبرز احتياجاتك...',
  },
};
