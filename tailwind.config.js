
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'tyckli-black': '#0D0D0D',
        'tyckli-dark': '#1A1A1A',
        'tyckli-fucsia': '#FF2D8D',
        'tyckli-fucsia-glow': '#FF4DA6',
        'tyckli-fucsia-light': '#FF7ABF',
        'tyckli-blue': '#3B82F6',
        'tyckli-purple': '#7C3AED',
        'tyckli-green': '#22C55E',
        'tyckli-red': '#EF4444',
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
        brand: {
          navy: '#0D1B6E',
          cyan: '#00BCD4',
          green: '#4CAF50',
          yellow: '#FFB300',
        }
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #FF2D8D, #7C3AED)',
        'platform-gradient': 'linear-gradient(to right, #FF2D8D, #FF4DA6)',
        'paw-pattern': 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 3.333c-1.84 0-3.333 1.493-3.333 3.334 0 1.84 1.493 3.333 3.333 3.333s3.333-1.493 3.333-3.333c0-1.84-1.493-3.334-3.333-3.334zm-8.333 5c-1.84 0-3.334 1.493-3.334 3.334 0 1.84 1.493 3.333 3.334 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.334-3.333-3.334zm16.666 0c-1.84 0-3.333 1.493-3.333 3.334 0 1.84 1.493 3.333 3.333 3.333 1.84 0 3.334-1.493 3.334-3.333 0-1.84-1.494-3.334-3.334-3.334zm-20 8.334c-1.84 0-3.333 1.493-3.333 3.333 0 1.84 1.493 3.333 3.333 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.333-3.333-3.333zm23.334 0c-1.84 0-3.334 1.493-3.334 3.333 0 1.84 1.494 3.333 3.334 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.333-3.333-3.333zm-11.667 1.666c-4.6 0-8.333 3.734-8.333 8.334 0 4.6 3.733 8.333 8.333 8.333 4.6 0 8.333-3.733 8.333-8.333 0-4.6-3.733-8.334-8.333-8.334z\' fill=\'%230D1B6E\' fill-opacity=\'0.12\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
        'paw-pattern-white': 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 3.333c-1.84 0-3.333 1.493-3.333 3.334 0 1.84 1.493 3.333 3.333 3.333s3.333-1.493 3.333-3.333c0-1.84-1.493-3.334-3.333-3.334zm-8.333 5c-1.84 0-3.334 1.493-3.334 3.334 0 1.84 1.493 3.333 3.334 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.334-3.333-3.334zm16.666 0c-1.84 0-3.333 1.493-3.333 3.334 0 1.84 1.493 3.333 3.333 3.333 1.84 0 3.334-1.493 3.334-3.333 0-1.84-1.494-3.334-3.334-3.334zm-20 8.334c-1.84 0-3.333 1.493-3.333 3.333 0 1.84 1.493 3.333 3.333 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.333-3.333-3.333zm23.334 0c-1.84 0-3.334 1.493-3.334 3.333 0 1.84 1.494 3.333 3.334 3.333 1.84 0 3.333-1.493 3.333-3.333 0-1.84-1.493-3.333-3.333-3.333zm-11.667 1.666c-4.6 0-8.333 3.734-8.333 8.334 0 4.6 3.733 8.333 8.333 8.333 4.6 0 8.333-3.733 8.333-8.333 0-4.6-3.733-8.334-8.333-8.334z\' fill=\'%23ffffff\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
      },
      borderRadius: {
        btn: '8px',
        card: '12px',
      }
    },
  },
  plugins: [],
}
