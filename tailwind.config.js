/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#D2B6A0",
        secondary: "#EFE8E1",
        highlight: "#B69273",
        base: "#F8F5F2",
        "text-main": "#3A312B",
        "text-muted": "#7B6E65",
        details: "#DCCFC3",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
