import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#0b0d12",
        signal: "#b8a36a",
        warning: "#9f2f2f"
      }
    }
  },
  plugins: []
} satisfies Config;
