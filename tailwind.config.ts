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
        'solana-purple': '#9945FF',
        'solana-green': '#00D084',
        'error-red': '#FF3B3B',
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        dark: {
          "primary": "#9945FF",
          "secondary": "#00D084",
          "accent": "#14F195",
          "neutral": "#1A1A1A",
          "base-100": "#0D0D0D",
          "info": "#3ABFF8",
          "success": "#00D084",
          "warning": "#FBBD23",
          "error": "#FF3B3B",
        },
      },
    ],
    darkTheme: "dark",
  },
};

export default config;
