module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        luxBg: "#0f0a15",
        luxPurple: "#2a1749",
        luxPurpleSoft: "#1b102c",
        luxGold: "#FFD700",
        luxGreen: "#2ecc71",
      },
      boxShadow: {
        glow: "0 0 25px rgba(255, 215, 0, 0.35)",
      },
      backgroundImage: {
        "lux-gradient":
          "radial-gradient(circle at top, rgba(255,215,0,0.14), transparent 50%), radial-gradient(circle at 80% 20%, rgba(87,45,175,0.2), transparent 55%)",
      },
    },
  },
  plugins: [],
};
