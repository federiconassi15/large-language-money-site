import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        llm: {
          blue: "#3B82F6",
          "blue-light": "#60A5FA",
          "blue-soft": "#BAE6FD",
          "blue-pale": "#E0F2FE",
          surface: "#F8FAFC",
          ink: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #BAE6FD 100%)",
        "gradient-card": "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(59, 130, 246, 0.12)",
        glow: "0 0 40px -8px rgba(96, 165, 250, 0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
