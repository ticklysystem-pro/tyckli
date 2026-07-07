

export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Brand Manual Colors (Fucsia)
        'tyckli-black': '#0D0D0D',
        'tyckli-dark': '#1A1A1A',
        'tyckli-fucsia': '#FF2D8D',
        'tyckli-fucsia-glow': '#FF4DA6',
        'tyckli-fucsia-light': '#FF7ABF',
        'tyckli-blue': '#3B82F6',
        'tyckli-purple': '#7C3AED',
        'tyckli-green': '#22C55E',
        'tyckli-red': '#EF4444',
        
        // Platform SaaS Colors (Fucsia accent)
        'platform-bg': '#0A0A0F',
        'platform-card': '#13131A',
        'platform-border': '#1E1E2E',
        'platform-violet': '#FF2D8D',
        'platform-violet-soft': '#FF4DA6',
        'platform-success': '#00E57A',
        'platform-error': '#FF3B5C',
        'platform-warning': '#FFB800',
        'platform-text': '#FFFFFF',
        'platform-text-secondary': '#A0A0B0',
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #FF2D8D, #7C3AED)',
        'platform-gradient': 'linear-gradient(to right, #FF2D8D, #FF4DA6)',
      },
      borderRadius: {
        'btn': '8px',
        'card': '12px',
      }
    },
  },
  plugins: [],
}

