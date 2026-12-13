/** @type {import('tailwindcss').Config} */
export default {
  /**
   * Tailwind v4 note:
   * Colors, shadows, fonts, and animations are now defined via @theme inline
   * in global.css so they can reference CSS variables and respond to
   * data-theme changes at runtime (dark ↔ light mode).
   *
   * This file now only needs the content array for class detection.
   */
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
};
