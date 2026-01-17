module.exports = {
  mode: "jit",

  theme: {
    extend: {
      colors: {
        primary: `#004225`,
        secondary: `#FFB000`,
        gray: `#868989`,
        light: `#fff`,
        dark: `#000`,
        semiDark: `#141414`,
        semiLight: `#F5F5F5`,
      },
    },

    fontFamily: {
      display: ['DINNextLTArabic', 'sans-serif'],
      body: ['DINNextLTArabic', 'sans-serif'],
    },

    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1400px',
    },

    container: {
      center: true,
      padding: '15px',
    },
  },

  variants: {},

  plugins: [
    // require('tailwindcss-logical'),
    // require('tailwindcss-dark-mode')()
  ],

  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
  ],
}
