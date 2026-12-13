# ODOOYO Website

![ODOOYO wordmark](./public/images/odooyo-wordmark-light.svg)

A high-performance, statically generated marketing website for an Odoo ERP implementation agency, built with Astro and Tailwind CSS.

## Overview

This project provides a modern, fast, and SEO-optimized web presence tailored specifically for selling Odoo ERP solutions to the Middle Eastern market (Arabic first). It features a robust design system, modular UI components, and complete content for 9 ERP modules and 5 industry verticals.

## Architecture

*   **Framework**: [Astro](https://astro.build) (Static Site Generation)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **i18n**: Custom lightweight dictionary approach (`src/i18n/`) with equivalent `/ar/` and `/en/` static route trees.
*   **Design**: Arabic-first (RTL), using logical CSS properties (`ms`, `me`, `ps`, `pe`, `start`, `end`).
*   **Performance**: Zero JavaScript dependencies (no React, Vue, Alpine, or jQuery). Mobile menus and accordions use pure HTML/CSS logic (checkbox hacks and `<details>/<summary>`).

## Directory Structure

\`\`\`text
src/
├── components/       # Reusable UI components (Nav, Footer, Hero, Cards)
├── i18n/             # Translation dictionaries and helpers (ar.ts, en.ts)
├── layouts/          # Astro layouts (Base, Page, Solution, Industry)
├── pages/            # File-based routing (pages/ar/...)
└── styles/           # Global CSS, Tailwind tokens, and animations
\`\`\`

## Getting Started

Since this is a standard Astro project:

1.  **Install dependencies**:
    \`\`\`bash
    npm install
    \`\`\`
2.  **Run development server**:
    \`\`\`bash
    npm run dev
    \`\`\`
3.  **Build for production**:
    \`\`\`bash
    npm run build
    \`\`\`

## Configuration

*   **Brand / Colors**: Modify tokens in `tailwind.config.mjs` and CSS variables in `src/styles/global.css`.
*   **Site Metadata / Translations**: Update `src/i18n/ar.ts` to change the site name, description, navigation links, and footer content.
*   **Contact Info**: Edit `src/components/DemoForm.astro` to set the target email (`mailto:`) and WhatsApp number.

## Customization Notes

*   **Icons**: SVG icons are inline for maximum performance and easy styling via Tailwind's `currentColor`.
*   **Solution screenshots**: Add `public/images/modules/<slug>.png` and optional numbered slides such as `<slug>-2.png` or `<slug>-3.webp`. The solution pages discover matching PNG, JPEG, WebP, and AVIF files and use the app-launcher screenshot until module-specific images are added.
*   **Typography**: The font family is currently set to standard sans-serif in `global.css`. If you wish to use a specific Arabic font (like Cairo or Tajawal), import it and update the `--font-sans` variable in `global.css`.
*   **English Version**: English pages are generated under `/en/` using professional English content and the same reusable layouts as Arabic.

## Additional project documentation

See [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md), [CONTENT_STRUCTURE.md](./CONTENT_STRUCTURE.md), [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md), and [SEO_CHECKLIST.md](./SEO_CHECKLIST.md).
