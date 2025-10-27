/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          burgundy: "#653031",
          burgundyMedium: "#844949",
          burgundySoft: "#7B4343",
          burgundyDark: "#301F1A",
          gold: "#AA926B",
          sand: "#D2C6AA",
          paper: "#E2DBCA",
          ink: "#301F1A"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: []
};
