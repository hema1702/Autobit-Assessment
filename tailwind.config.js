/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: "#1E5DFF",
        panel: "#0b0b0b",
        subtleGray: "#9ca3af"
      },
      borderRadius: {
        xl2: "14px"
      }
    },
  },
  plugins: [],
}
