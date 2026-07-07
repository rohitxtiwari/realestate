/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F1E8',      // warm plaster wall
        ink: '#2B2A25',        // charcoal walnut, primary text
        moss: {
          DEFAULT: '#5B6E52',  // moss green, primary action color
          dark: '#465440',
          light: '#8A9B7E',
        },
        clay: {
          DEFAULT: '#A56B4B',  // wood-stain / terracotta-brick, secondary accent
          light: '#C99872',
        },
        stone: {
          DEFAULT: '#6E7A78',  // slate stone, tertiary / links
          light: '#A9B3AF',
        },
        sand: '#ECE5D5',        // card / section background
        sandstone: '#D8B88C',
        teak: '#8B5E3C',
        granite: '#5C5C58',
        basalt: '#3F4340',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
