import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0B1F3B",
          secondary: "#14B8A6",
          accent: "#3B82F6",
          surface: "#F8FAFC"
        }
      },
      boxShadow: {
        glass: "0 8px 40px rgba(11, 31, 59, 0.1)"
      }
    }
  },
  plugins: []
};

export default config;
