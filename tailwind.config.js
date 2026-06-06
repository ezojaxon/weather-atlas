module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "weather-primary": "#0B1D39",
        "weather-secondary": "#38BDF8",
        "weather-accent": "#60A5FA",
        "weather-dark": "#050B18",
        "weather-card": "#0F2A4A",
        "weather-glass": "rgba(255,255,255,0.08)"
      },
      backgroundImage: {
        "weather-gradient": "linear-gradient(180deg, #0B1D39 0%, #050B18 100%)"
      },
      boxShadow: {
        weather: "0 10px 40px rgba(0,0,0,0.45)"
      }
    },
  },
  plugins: [],
};