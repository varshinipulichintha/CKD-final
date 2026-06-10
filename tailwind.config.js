/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#e6f6f7",
        foreground: "#0f172a",
        primary: "#14b8a6",
        destructive: "#ef4444",
        success: "#22c55e",
        muted: "#f1f5f9",
      },
    },
  },
  plugins: [],
};