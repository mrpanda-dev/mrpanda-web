/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        "source-han-sans": ['Source Han Sans CN VF'],
      },
    },
  },
  plugins: [],
};
