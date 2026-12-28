/** @type {import('tailwindcss').Config} */
const contentRoot = process.env.NODE_ENV === "production" ? "site" : "_site";

module.exports = {
  content: [`./${contentRoot}/**/*.{html,webc}`, `./src/**/*.{html,webc}`],
  theme: {
    extend: {
      colors: {
        linen: "#F0E7DA",
        parchment: "#FAF6F0",
        sand: "#F3ECE0",
        espresso: "#17120D",
        ink: {
          DEFAULT: "#231911",
          muted: "#6E5C4C",
        },
        bronze: {
          DEFAULT: "#5C3A1E",
          dark: "#432812",
          deep: "#2C1A0B",
        },
        brass: {
          DEFAULT: "#C89B54",
          bright: "#D8A962",
          rim: "#D4AA63",
        },
        cypress: {
          DEFAULT: "#1E6B3A",
          dark: "#16522C",
        },
        terracotta: "#C0483A",
        rule: "#D7C8B5",
      },
      fontFamily: {
        serif: [
          "Iowan Old Style",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        plaque: "0 20px 45px -18px rgba(35, 25, 17, 0.28), 0 4px 12px -4px rgba(35, 25, 17, 0.12)",
        phone: "0 30px 60px -18px rgba(35, 25, 17, 0.42), 0 8px 20px -8px rgba(35, 25, 17, 0.22)",
      },
    },
  },
  plugins: [],
};
