import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}", // Don't forget the features folder
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'card-bg': 'var(--card-bg)',
        'border-color': 'var(--border-color)',
        heist: {
          red: 'var(--color-heist-red)',
          dark: 'var(--color-heist-dark)',
          gray: 'var(--color-heist-gray)',
          gold: 'var(--color-heist-gold)',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'], // Body text
        display: ['var(--font-anton)'], // Headlines (THE HEIST FONT)
      },
      backgroundImage: {
        'heist-gradient': 'linear-gradient(to bottom, rgba(20,20,20,0) 0%, var(--background) 100%)',
      }
    },
  },
  plugins: [],
};
export default config;