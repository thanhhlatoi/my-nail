/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
  extend: {
    colors: {
      primary: "#D8B192",
      secondary: "#F4D2B9",
      background: "#FCF8EF",
      surface: "#F1E9D6",
      text: "#323232",
      textSecondary: "#767676",
    },
  },
},
  plugins: [],
}

