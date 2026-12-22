/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      // Near-black pages; logo green as the accent, logo red for calls to
      // action. Ink text on leaf/mint, white on everything else.
      colors: {
        night: "#0D0D0D",
        surface: { DEFAULT: "#1F1F1F", light: "#2C2C2C" },
        red: { DEFAULT: "#D61F1C", dark: "#AE1411" },
        leaf: "#4FCB35",
        mint: "#EAF9DF",
        ink: "#12160F",
        muted: "#BDB9B5",
      },
      fontFamily: {
        sans: ["Lexend", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "sans-serif"],
        display: ["Archivo", "Lexend", "sans-serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
}
