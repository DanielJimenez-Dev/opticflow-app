import type { Config } from "tailwindcss";

const config: Config = {
  // Verifica que estas rutas coincidan exactamente con tu estructura de carpetas
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: "#00f3ff", // Tu color neón
      },
    },
  },
  plugins: [],
};
export default config;