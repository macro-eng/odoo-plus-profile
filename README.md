# Odoo ERP Profile Website

A high-performance, statically generated marketing website for an Odoo ERP implementation agency, built with Astro and Tailwind CSS.

## Overview

This project provides a modern, fast, and SEO-optimized web presence tailored specifically for selling Odoo ERP solutions to the Middle Eastern market (Arabic first). It features a robust design system, modular UI components, and complete content for 9 ERP modules and 5 industry verticals.

## Architecture

*   **Framework**: [Astro](https://astro.build) (Static Site Generation)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **i18n**: Custom lightweight dictionary approach (`src/i18n/`) — completely separate from Astro's i18n routing to keep the build pure and static.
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
*   **Typography**: The font family is currently set to standard sans-serif in `global.css`. If you wish to use a specific Arabic font (like Cairo or Tajawal), import it and update the `--font-sans` variable in `global.css`.
*   **English Version**: The site is structured to support English, but currently only the `/ar` pages are implemented. To add English, copy `src/pages/ar` to `src/pages/en` and translate the content, then update `src/i18n/en.ts`.
