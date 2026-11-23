/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0B0B0D',
          900: '#121215',
          850: '#18181D',
          800: '#202027',
          700: '#2D2D37',
          600: '#3F3F4C',
        },
        gold: {
          300: '#F9DF88',
          400: '#F3CE5A',
          500: '#D4AF37', // Traditional Andhra royal gold
          600: '#B59021',
          700: '#8A6B12',
        },
        copper: {
          300: '#F3AE85',
          400: '#E48956',
          500: '#C76A36',
          600: '#A75021',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF5EA',
          200: '#F3E9D2',
          300: '#E4D3AF',
          400: '#C9B182',
        },
        leaf: {
          400: '#2A8B52',
          500: '#1C6F3F', // Banana leaf green
          600: '#145731',
          700: '#0D4023',
          900: '#072514',
        },
        guntur: {
          500: '#C92A2A', // Guntur mirchi spice red
          600: '#A61E1E',
          700: '#7E1313',
        }
      },
      fontFamily: {
        serif: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        marcellus: ['"Marcellus"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        telugu: ['"Noto Sans Telugu"', '"Mandali"', '"Suranna"', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.25)',
        'copper-glow': '0 0 25px -5px rgba(199, 106, 54, 0.25)',
        'leaf-glow': '0 0 25px -5px rgba(28, 111, 63, 0.25)',
        'card-elevated': '0 12px 32px -4px rgba(0, 0, 0, 0.5), 0 4px 12px -2px rgba(0, 0, 0, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-gradient': 'linear-gradient(135deg, #F9DF88 0%, #D4AF37 50%, #B59021 100%)',
        'copper-gradient': 'linear-gradient(135deg, #F3AE85 0%, #C76A36 50%, #A75021 100%)',
        'dark-gradient': 'linear-gradient(180deg, rgba(18,18,21,0.85) 0%, rgba(11,11,13,0.98) 100%)',
      }
    },
  },
  plugins: [],
}
