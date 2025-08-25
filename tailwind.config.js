// // tailwind.config.js
// module.exports = {
//   content: ['./index.html', './src/**/*.{js,jsx}'],
//   theme: {
//     extend: {
//       animation: {
//         'fade-in': 'fadeIn 1s ease-out forwards',
//         'fade-in-down': 'fadeInDown 1s ease-out forwards',
//         'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
//         'scale-in': 'scaleIn 0.6s ease-out forwards',
//         'pulse-slow': 'pulse 3s ease-in-out infinite',
//       },
//       keyframes: {
//         fadeIn: {
//           '0%': { opacity: 0 },
//           '100%': { opacity: 1 }
//         },
//         fadeInDown: {
//           '0%': { opacity: 0, transform: 'translateY(-20px)' },
//           '100%': { opacity: 1, transform: 'translateY(0)' }
//         },
//         slideInLeft: {
//           '0%': { opacity: 0, transform: 'translateX(-30px)' },
//           '100%': { opacity: 1, transform: 'translateX(0)' }
//         },
//         scaleIn: {
//           '0%': { opacity: 0, transform: 'scale(0.9)' },
//           '100%': { opacity: 1, transform: 'scale(1)' }
//         },
//       },
//       boxShadow: {
//         'glow-yellow': '0 0 15px rgba(234, 179, 8, 0.6)',
//         'glow-white': '0 0 10px rgba(255,255,255,0.2)'
//       },
//     },
//   },
//   plugins: [],
// }


// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-in-down': 'fadeInDown 1s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        fadeInDown: {
          '0%': { opacity: 0, transform: 'translateY(-20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        slideInLeft: {
          '0%': { opacity: 0, transform: 'translateX(-30px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' }
        },
        scaleIn: {
          '0%': { opacity: 0, transform: 'scale(0.9)' },
          '100%': { opacity: 1, transform: 'scale(1)' }
        },
      },
      boxShadow: {
        'glow-yellow': '0 0 15px rgba(234, 179, 8, 0.6)',
        'glow-white': '0 0 10px rgba(255,255,255,0.2)'
      },
    },
  },
  plugins: [],
}
