/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ocean-deep': '#0A1628',
        'ocean-mid': '#0F1E36',
        'ocean-surface': '#141F35',
        'off-white': '#E8EDF2',
        'copper': '#C87941',
        'copper-light': '#D9956C',
        'copper-muted': '#9A5A2D',
        'slate-warm': '#1E2A40',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'mono': ['Source Code Pro', 'monospace'],
      },
      animation: {
        'scan': 'scan-line 8s linear infinite',
        'tick': 'tick-pulse 1.5s ease-in-out infinite',
        'beam': 'beam-flow 3s linear infinite',
        'marquee': 'marquee-left 35s linear infinite',
        'dot': 'dot-blink 2s ease-in-out infinite',
        'slide-down': 'slide-down 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      backgroundImage: {
        'copper-gradient': 'linear-gradient(135deg, #C87941 0%, #D9956C 50%, #C87941 100%)',
        'metric-gradient': 'linear-gradient(180deg, #E8EDF2 0%, rgba(232, 237, 242, 0.35) 100%)',
      },
    },
  },
  plugins: [],
};