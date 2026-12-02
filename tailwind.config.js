/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#F3EFE8",
        burgundy: "#40372F",
        oxblood: "#8A7357",
        choco: "#E9E2D7",
        rose: "#9B7955",
        cream: "#25231F",
        parchment: "#5F574D",
        smoke: "#777168",
        hair: "rgba(54,48,40,0.16)",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', "monospace"],
      },
      fontSize: {
        "display-hero": ["clamp(4.5rem, 13vw, 12rem)", { lineHeight: "0.82", letterSpacing: "-0.055em" }],
        "display-xl": ["clamp(3rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.5rem, 5vw, 4.7rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(1.75rem, 3.5vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      maxWidth: { prose: "64ch" },
      boxShadow: { soft: "0 24px 70px rgba(38,31,24,.10)" },
    },
  },
  plugins: [],
};
