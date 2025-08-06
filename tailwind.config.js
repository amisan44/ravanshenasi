/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/preline/dist/*.js"     // برای شناسایی کلاس‌های JS-محور
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('preline/plugin'),             // پلاگین رسمی Preline
    require('@tailwindcss/forms'),
  ],
};
