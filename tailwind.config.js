/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#05070d",
        ink: "#e5edff",
        accent: "#22d3ee",
        accentSoft: "#0b3a47",
        panel: "#101726"
      },
      boxShadow: {
        lift: "0 20px 45px rgba(1, 6, 20, 0.45)"
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      }
    }
  },
  plugins: []
};
