/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F1E36",
        accent: "#D4A853",
        dark: "#0F1E36",
        light: "#F2EFE9",
        sh: {
          canvas: "#F2EFE9",
          surface: "#FAF8F5",
          elevated: "#F1EDE4",
          border: "#E2DCD0",
          oxford: "#0F1E36",
          oxfordHover: "#091324",
          emerald: "#0E6B6B",
          emeraldHover: "#094F4F",
          gold: "#D4A853",
          goldLight: "#FBF3E0",
          terracotta: "#C25934",
          verified: "#0284C7",
        },
      },
    },
  },
  plugins: [],
};
