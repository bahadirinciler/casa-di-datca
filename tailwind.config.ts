import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Editoryal Toskana paleti (Lovable referansı)
        cream: { DEFAULT: "#F5F1E8", sand: "#EFE9DC", line: "#D9D3C4" },
        ink: { DEFAULT: "#1C1B14", soft: "#5E5A4C", mute: "#8A8574" },
        olive: { DEFAULT: "#5B653F", btn: "#56613D", hover: "#48522F", deep: "#2F3121", mist: "#C8C5B1", forest: "#3B4D2B" },
        // Turizmlink kartının özel tonları (istenen spesifikasyon)
        badge: { cream: "#F1EDE4", terracotta: "#9E472A", "terracotta-dark": "#83391F" },
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        script: ['"Great Vibes"', "cursive"],
      },
      letterSpacing: { tightest: "-0.03em", label: "0.3em" },
      boxShadow: {
        floating: "0 2px 4px rgba(47,49,33,0.06), 0 14px 32px -10px rgba(47,49,33,0.28), 0 32px 64px -28px rgba(47,49,33,0.25)",
      },
      transitionTimingFunction: { spring: "cubic-bezier(0.34, 1.56, 0.64, 1)", soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
} satisfies Config;
