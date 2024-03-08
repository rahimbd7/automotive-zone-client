/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class'
  ,
  theme: {
    extend: {
      backgroundImage: {
        'slider-1': "url('https://i.ibb.co/7pdq0p3/pexels-lalesh-aldarwish-168938.jpg')",
        "slider-2": "url('https://i.ibb.co/RN8dg6Z/pexels-adrian-dorobantu-2127733.jpg')",
        "slider-3": "url('https://i.ibb.co/gZtLkss/pexels-mike-bird-193995.jpg')",
        "slider-4": "url('https://i.ibb.co/c6rr17b/pexels-pixabay-358189.jpg')",
        "slider-5": "url('https://i.ibb.co/8Xh7gWL/pexels-mike-bird-1104768.jpg')",
        "slider-6": "url('https://i.ibb.co/HC8KdFv/pexels-mike-bird-1009871.jpg')",
        "slider-7": "url('https://i.ibb.co/FxhhhkQ/pexels-erik-mclean-17507727.jpg')",
        "slider-8": "url('https://i.ibb.co/svFDtDK/pexels-jay-pizzle-3764986.jpg')",
        "slider-9": "url('https://i.ibb.co/R0xw7Fs/pexels-mike-bird-100653.jpg')"
      }
    },
  },
  plugins: [require("daisyui")],
}

