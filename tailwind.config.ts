import type { Config } from "tailwindcss";
import plugin from 'tailwindcss/plugin';
import flowbiteReact from "flowbite-react/plugin/tailwindcss";
import flowbitePlugin from "flowbite/plugin";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/flowbite-react/**/*.js",
    ".flowbite-react\\class-list.json",
    ".flowbite-react/class-list.json"
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        patcolor: '#27AAE1',
        'patcolor-dark': '#1E8FC2',
        ink: '#0F172A',
        muted: '#475569',
        surface: '#F8FAFC',
      },
    },

    fontFamily: {
      // 'akshar': ['Akshar', 'sans-serif'],
      sans: ['var(--font-akshar)', 'sans-serif'],
    }
    
  },
  plugins: [
     flowbitePlugin,
        plugin(function ({addVariant}) {
        addVariant('progress-unfilled', ['&::-webkit-progress-bar', '&']);
        addVariant('progress-filled', ['&::-webkit-progress-value', '&::-moz-progress-bar', '&']);
       
    }),
     flowbiteReact
  ],
};
export default config;