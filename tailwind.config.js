/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { vazir: ["Vazirmatn","ui-sans-serif","system-ui"] },
      colors: {
        ink: "#0b1020",
        card: "#121833",
        accent: "#7c3aed",
        soft: "#e6e9f2"
      },
      boxShadow: {
        glass: "0 10px 40px rgba(0,0,0,.25)"
      }
    }
  },
  plugins: []
}
