/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: "#2997FF",
        gray: "#86868b",
        gray100: "#94928d",
        gray200: "#afafaf",
        gray300: "#424245",
        black100: "#101010",
      },
    },
  },
  plugins: [],
};