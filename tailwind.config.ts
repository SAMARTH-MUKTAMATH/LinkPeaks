import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        cobalt: { DEFAULT: "#1746d1", dot: "#2453de" },
        ink: "#071540",
        balloon: "#ffffff",
        button: "#ffd02e",
      },
      fontFamily: {
        signature: ["Yellowtail", "cursive"],
        sans: ["Anek Latin Variable", ...defaultTheme.fontFamily.sans],
      },
    },
  },
} satisfies Config;
