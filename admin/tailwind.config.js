// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src//*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       gridTemplateColumns:{
//         'auto':'repeat(auto-fill, minmax(200px, 1fr))'
//       },
//       colors:{
//         'primary':'#1d4a74'
//       }
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
      },
      colors: {
        'primary': '#0b8395ff',
      },
    },
  },
  plugins: [],
}
