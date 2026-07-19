import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12332F",
        sea: "#0E5C57",
        limestone: "#F1ECDF",
        brass: "#B8863A",
        bougainvillea: "#B84066",
        cloud: "#8A9490",
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "sans-serif"],
        sans: ["var(--font-latin)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        khidma: "8px",
      },
      keyframes: {
        beaconSweep: {
          "0%": { opacity: "0.4", transform: "translateX(-100%)" },
          "100%": { opacity: "1", transform: "translateX(100%)" },
        },
      },
      animation: {
        beacon: "beaconSweep 0.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
