import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17231f",
        muted: "#718078",
        brand: { DEFAULT: "#167653", dark: "#105b40", soft: "#e8f4ee" },
        canvas: "#f6f8f6"
      },
      boxShadow: { card: "0 8px 28px rgba(22, 45, 34, 0.06)" }
    }
  },
  plugins: []
};
export default config;