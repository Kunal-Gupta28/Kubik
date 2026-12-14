import plugin from "tailwindcss/plugin";
import { scopes } from "./tailwind.scopes";
import keyframes from "./tailwind.keyframes";
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes,
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      screens: {
        '4k': '2560px',
      },
    },
  },
  plugins: [plugin(({ addVariant }) => {
    for (const [name, selectors] of scopes) addVariant(name, selectors);
  })],
}