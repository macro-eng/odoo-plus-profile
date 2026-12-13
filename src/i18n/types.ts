/**
 * i18n/types.ts
 * Strongly-typed translation contract for Arabic (and future English) locale.
 * All page-specific content is written inline in .astro pages.
 * This file contains only shared/UI-level strings.
 */

export type Locale    = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

// ── Module slugs ─────────────────────────────────────────────
export type ModuleSlug =
  | 'accounting'
  | 'sales'
  | 'purchase'
  | 'inventory'
  | 'pos'
  | 'hr'
  | 'manufacturing'
  | 'projects'
  | 'reporting';

// ── Industry slugs ────────────────────────────────────────────
export type IndustrySlug =
  | 'retail'
  | 'trading'
  | 'hotels'
  | 'services'
  | 'multi-branch';

// ── Sub-interfaces ────────────────────────────────────────────
export interface SiteConfig {
  name:        string;
  tagline:     string;
  description: string;
  locale:      string;
  dir:         Direction;
  lang:        Locale;
}

export type NavModules = { [K in ModuleSlug]: string };
export type NavIndustries = { [K in 'retail' | 'trading' | 'hotels' | 'services' | 'multiBranch']: string };

export interface NavConfig {
  solutions:   string;
  industries:  string;
  about:       string;
  whyUs:       string;
  howItWorks:  string;
  comparison:  string;
  faq:         string;
  contact:     string;
  requestDemo: string;
  switchLang:  string;
  modules:     NavModules;
  industryMenu: NavIndustries;
}

export interface FooterContact {
  email:          string;
  whatsapp:       string;
  whatsappDisplay:string;
}

export interface FooterConfig {
  description: string;
  columns: {
    solutions:  string;
    industries: string;
    company:    string;
    legal:      string;
  };
  links: Record<string, string>;
  contact:   FooterContact;
  copyright: string;
  builtWith: string;
}

export interface CommonStrings {
  requestDemo:      string;
  requestDemoFree:  string;
  learnMore:        string;
  contactUs:        string;
  viewAll:          string;
  getStarted:       string;
  keyFeatures:      string;
  useCases:         string;
  targetAudience:   string;
  backToSolutions:  string;
  backToIndustries: string;
  placeholder:      string;
  modulesTitle:     string;
  industriesTitle:  string;
}

export interface DemoStrings {
  pageTitle:        string;
  pageSubtitle:     string;
  formName:         string;
  formEmail:        string;
  formPhone:        string;
  formCompany:      string;
  formMessage:      string;
  formSubmit:       string;
  orContactVia:     string;
  whatsappCTA:      string;
  emailCTA:         string;
  namePlaceholder:  string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  companyPlaceholder:string;
  messagePlaceholder:string;
}

// ── Root Translation type ─────────────────────────────────────
export interface Translation {
  site:   SiteConfig;
  nav:    NavConfig;
  footer: FooterConfig;
  common: CommonStrings;
  demo:   DemoStrings;
}
