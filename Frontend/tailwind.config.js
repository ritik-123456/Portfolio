/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#09070d",
        secondary: "#cfcfdb",
        tertiary: "#130f1e",
        "black-100": "#0e0b16",
        "black-200": "#06050a",
        "white-100": "#ffffff",
        sentry: {
          bg: "#09070d",
          surface: "#161224",
          purple: "#362d59",
          blurple: "#6a5fc1",
          violet: "#7553ff",
          lime: "#c2ef4e",
          pink: "#fd44b0",
          coral: "#f4834f",
          green: "#72c219",
          muted: "#8a86a4",
        },
      },
      fontFamily: {
        sans: ["Rubik", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Rubik", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0px 30px 90px -25px rgba(0, 0, 0, 0.85)",
        sentry: "0px 0px 0px 1px #362d59, 0px 24px 60px -20px rgba(106, 95, 193, 0.35)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "none",
      },
    },
  },
  plugins: [],
};
