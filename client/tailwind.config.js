/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-espresso': '#392536',
        'rich-plum': '#6944A5',
        'soft-lavender': '#E9DDF7',
        'warm-ivory': '#FFF9F1',
        'caramel': '#C99561',
        'muted-brown': '#8B7168',
        // Admin Portal palette
        'espresso-brown': '#38271F',
        'warm-cream': '#F5EFE6',
        'admin-caramel': '#B9855B',
        'muted-sage': '#87917A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'brutal': '5px 5px 0px #392536',
        'brutal-sm': '3px 3px 0px #392536',
        'brutal-lg': '8px 8px 0px #392536',
        'brutal-hover': '7px 7px 0px #392536',
        'brutal-active': '2px 2px 0px #392536',
        'brutal-plum': '5px 5px 0px #6944A5',
        // Admin Portal shadows
        'admin': '5px 5px 0px #38271F',
        'admin-sm': '3px 3px 0px #38271F',
        'admin-lg': '7px 7px 0px #38271F',
        'admin-active': '2px 2px 0px #38271F',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
};
