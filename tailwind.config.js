
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  plugins: [],
  theme: {
    extend: {
      keyframes: {
        slideUpFadeOut: {
          '0%': { transform: 'translateY(0%)', opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' },
        },
        slideUpFadeIn: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0%)', opacity: '1' },
        },
      },
      animation: {
        slideUpFadeOut: 'slideUpFadeOut 0.5s ease-in-out forwards',
        slideUpFadeIn: 'slideUpFadeIn 0.5s ease-in-out forwards',
      },
    },
  },
}
