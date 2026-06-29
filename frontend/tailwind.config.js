/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a", // Noir profond
        foreground: "#ffffff", // Blanc pur
        surface: "#171717", // Gris très sombre pour les cartes
        surfaceHover: "#262626",
        border: "#333333", // Lignes de séparation fines
        accent: {
          DEFAULT: "#059669", // Vert émeraude lourd (thème e-commerce premium)
          hover: "#047857",
          light: "#10b981",
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['var(--font-playfair)', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      }
    },
  },
  plugins: [],
};
