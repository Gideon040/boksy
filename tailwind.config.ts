import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        boksie: {
          coral: "#FF6154",
          yellow: "#FFD23F",
          mint: "#3ECFA0",
          purple: "#7B61FF",
          blue: "#4DA1FF",
          pink: "#FF7EB3",
          dark: "#1A1035",
          cream: "#FFF9F0",
        },
      },
      fontFamily: {
        heading: ["Bricolage Grotesque", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
