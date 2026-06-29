/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc", // slate-50 - lumineux
        foreground: "#0f172a", // slate-900 - texte très lisible
        surface: "#ffffff", // white - cartes
        surfaceHover: "#f1f5f9", // slate-100
        border: "#e2e8f0", // slate-200
        accent: {
          DEFAULT: "#2563eb", // blue-600 - vibrant e-commerce
          hover: "#1d4ed8", // blue-700
          light: "#dbeafe", // blue-100
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'ui-serif', 'serif'],
      }
    },
  },
  plugins: [],
};
