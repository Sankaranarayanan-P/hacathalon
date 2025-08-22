/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'header-bg': '#010842',
        'header-text': '#ffffff',
        'header-accent': '#4F46E5',
      },
    },
  },
  plugins: [],
};
