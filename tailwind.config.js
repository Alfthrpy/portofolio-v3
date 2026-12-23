const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // The interface itself stays neutral. Every other colour on the site
      // comes from the photo or screenshot on screen.
      colors: {
        night: "#0e0d0b",
        bone: "#f6f3ec",
        sand: "#e6dace",
        umber: { DEFAULT: "#2a2118", soft: "#5f5346" },
      },
      fontFamily: {
        sans: ["var(--font-host-grotesk)", ...defaultTheme.fontFamily.sans],
      },
    },
  },
};
