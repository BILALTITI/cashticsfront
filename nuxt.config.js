const primary = '#004225';
const accent = '#004225';

export default {
  publicRuntimeConfig: {
    API_URL: process.env.API_URL,
    LOCAL_HOST_URL: process.env.LOCAL_HOST_URL,
    HOST_NAME: process.env.HOST_NAME || 'https://cashtics.com',
    GTM_ID: process.env.GTM_ID,
    STRIPE_PUBLIC_KEY: process.env.STRIPE_PUBLIC_KEY,
    STRIPE_PRICE_ID: process.env.STRIPE_PRICE_ID,
  },

  target: 'server',
  // server: {
  //   port: 39336, // default: 3000
  // },

  buildModules: ['nuxt-font-loader', '@nuxt/postcss8'],

  modules: [
    '@nuxtjs/axios',
    'nuxt-i18n',
    '@nuxtjs/sitemap',
    '@nuxtjs/toast',
    '@nuxtjs/gtm',
    '@nuxtjs/pwa',
    ['vue-scrollto/nuxt', { duration: 250 }],
  ],

  plugins: [
    '@/plugins/axios',
    '@/plugins/mixins',
    '@/plugins/wow',
    '@/plugins/vue-phone-number-input',
    { src: '@/plugins/swiper', mode: 'client' },
    { src: '@/plugins/echo', mode: 'client' },
  ],

  css: ['@/assets/sass/app.scss', '@/assets/css/tailwind.css', '@/assets/css/swiper.css'],

  gtm: {
    id: process.env.GTM_ID,
    scriptDefer: true,
  },

  router: { middleware: ['errors', 'nav', 'auth'] },

  axios: {
    baseURL: process.env.API_URL || 'http://localhost:3000/api',
    retry: { retries: 0 },
  },

  toast: { duration: 5000, keepOnHover: true },

  fontLoader: { url: '/fonts/fonts.css' },

  sitemap: {
    hostname: process.env.HOST_NAME || 'http://localhost:3000',
    gzip: true,
    i18n: {
      defaultLocale: 'ar',
      locales: ['ar', 'en'],
      routesNameSeparator: '___',
    },
  },

  i18n: {
    strategy: 'prefix_except_default',
    seo: true,
    lazy: true,
    langDir: 'lang/',
    defaultLocale: 'ar',
    vueI18nLoader: true,
    vueI18n: {
      fallbackLocale: 'ar',
    },
    locales: [
      { code: 'ar', iso: 'ar-EG', name: 'Arabic', dir: 'rtl', file: 'ar.js' },
      { code: 'en', iso: 'en-US', name: 'English', dir: 'ltr', file: 'en.js' },
      { code: 'ar', iso: 'ar-EG', name: 'Arabic', dir: 'rtl', file: 'ar.js' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root', 
      alwaysRedirect: true,
      fallbackLocale: 'en',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'ar',
    },
  },

  loading: { color: primary },

  render: { http2: { push: true } },

pwa: {
  manifest: {
    lang: 'ar',
    theme_color: primary,
    name: 'Cashtics',
    display: 'standalone',
  },
  workbox: {
    // Exclude checkout success route from caching
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/cashtics\.com\/dashboard\/checkout\/success.*/,
        handler: 'NetworkOnly',
        options: {
          cacheName: 'checkout-success',
        },
      },
    ],
    // Don't cache navigation requests to success page
    navigateFallback: '/index.html',
    navigateFallbackDenylist: [/^\/dashboard\/checkout\/success/],
  },
},
  generate: { fallback: true },
  components: true,

  build: {
    splitChunks: { layouts: true, pages: true, commons: true },

    extractCSS: true,

    optimizeCSS: true,

    optimization: {
      splitChunks: {
        cacheGroups: {
          styles: {
            name: 'styles',
            test: /\.(css|vue)$/,
            chunks: 'all',
            enforce: true,
          },
        },
      },
    },

    postcss: {
      plugins: {
        tailwindcss: {},
        autoprefixer: {},
      },

      preset: {
        features: { 'focus-within-pseudo-class': false },
      },
    },
  },

  head: {
    titleTemplate: 'Cashtics - %s',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: `Monetize your social media interactions with Cashtics! Earn money by performing simple tasks like liking, commenting, and more. Brands can easily add tasks, and you can boost your income effortlessly. Join Cashtics now and turn your everyday actions into real earnings.`,
      },
      { hid: 'google', name: 'google', content: 'notranslate' },
    ],
    link: [{ rel: 'icon', type: 'image/png', href: '/icon.png' }],
  },
};
