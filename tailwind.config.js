// tailwind.config.js
import daisyui from "daisyui"
import themes from "daisyui/src/theming/themes"
import defaultTheme from "tailwindcss/defaultTheme"

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["YekanBakh", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        sepehr: {
          ...themes["[data-theme=light]"],
          primary: "#f97316",
          "primary-content": "#ffffff",
          secondary: "#fb923c",
          accent: "#f59e0b",
        },
      },
    ],
  },
}
