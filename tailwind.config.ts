import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        boksie: {
          'purple-deep': '#491C6F',
          'purple-mid': '#6B2D8B',
          'magenta': '#A64B65',
          'gold': '#E3B603',
          'gold-light': '#F5D547',
          'dark': '#1A1035',
        },
      },
      fontFamily: {
        heading: ["Fredoka", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
