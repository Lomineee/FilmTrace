export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "sans-serif"] },
      colors: {
        bg: {
          light: "#E5E5E5",
          dark: "#0F0F0F",
        },
        grid: {
          light: "#D4D4D4",
          dark: "#1F1F1F",
        },
        card: {
          light: "#FFFFFF",
          dark: "#1A1A1A",
        },
        border: {
          light: "#D1D5DB",
          dark: "#2A2A2A",
        },
        text: {
          main: { light: "#111111", dark: "#FFFFFF" },
          secondary: { light: "#6B7280", dark: "#9CA3AF" },
        },
      },
    },
  },
  plugins: [],
}