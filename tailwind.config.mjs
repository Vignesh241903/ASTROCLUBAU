/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design 1 (AuthKit) Luminous Midnight Blue Color Panel
        lumen: {
          canvas: "#05060f",
          tile: "#070811",
          glass: "#090a14",
          wash: "#10121d",
          edge: "#1b1e2a",
          light: "#d8ecf8",
          blue: "#98c0ef",
          ink: "#d1e4fa",
          glint: "#c2ccff",
          quote: "#c7d3ea",
          body: "#9da7ba",
          muted: "#81899b",
          violet: "#663af3",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-caslon)", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        "lumen-card": "cubic-bezier(0.6, 0.6, 0, 1)",
        "sequel-nav": "cubic-bezier(0.4, 0, 0.2, 1)",
        "sequel-close": "cubic-bezier(0, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
