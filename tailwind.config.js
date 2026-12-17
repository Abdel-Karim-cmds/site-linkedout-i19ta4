/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
          "colors": {
                "dominant": "#4dff00",
                "accent": "#14b8a6"
          }
    },
  },
  plugins: [],
};
