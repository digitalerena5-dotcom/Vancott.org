import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#03030A",
        "navy-deep": "#0B2A49",
        "blue-700": "#064C7C",
        brand: "#1E4DFF",
        "blue-400": "#A9C6F7",
        slate: "#34415D",
        steel: "#5C687D",
        royal: "#3553A4",
      },
      fontFamily: {
        display: ["var(--font-display)", "Sora", "Poppins", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
