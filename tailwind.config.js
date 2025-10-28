/** @type {import('tailwindcss').Config} */
export default {
  content: [ "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
      xs:"355px",
     
      sm: "500px", // ← customized!
      md: "700px",
      lg: "1024px",
    },
      width:{
        60:"60vw",
        70:"70vw",
        80:"80vw",
        90:"90vw"
      }
    },
  },
  plugins: [],
}

