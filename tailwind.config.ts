// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      fontFamily: {
        gothic: ['"Pirata One"', "cursive"],
        hand: ['"Caveat"', "cursive"],
        mono: ['"Courier Prime"', "monospace"],
      },
      colors: {
        cream: "#faf7f2",
        ink: "#2d2a2e",
        "dusty-pink": "#f4d4d4",
        "dusty-pink-dark": "#eec0c0",
        lavender: "#d4c5e2",
        sage: "#c8d4c8",
        "paper-white": "#fdfbf7",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
} satisfies Config;
