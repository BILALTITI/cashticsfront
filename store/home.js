export const state = () => ({
  loading: true,
  nav: false,
  assets: {},
  homeData: {
    // hero_section: {},
    // abouts: {},
    // sliders: [],
    // categories: [],
    // services: [],
    // offers: [],
    // doctors: [],
    // testimonials: [],
    // blogs: [],
    // custom_pages: [],
    // contact_info: {},
    // visions: {},
    // values: {},
    // messages: {},
    // goals: {},
    // settings: {},
    // active_site_models: {},
    // marketing_tools: {},
  },
});

export const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading;
  },

  SET_DATA(state, data) {
    state.homeData = { ...state.homeData, ...data };
  },

  nav: (state, bool) => {
    state.nav = bool;
  },

  assets: (state, assets) => {
    state.assets = assets;
  },
};

export const actions = {
  async getData({ commit }) {
    commit('SET_LOADING', true);

    try {
      // Fetch all the required data in parallel using `Promise.all`
      const [
        // hero_section,
        // abouts,
        // sliders,
        // categories,
        // services,
        // offers,
        // doctors,
        // testimonials,
        // blogs,
        // custom_pages,
        // contact_info,
        // visions,
        // values,
        // messages,
        // goals,
        // settings,
        // active_site_models,
        // marketing_tools,
      ] = await Promise.all([
        // this.$axios.get(`site/hero_section`),
        // this.$axios.get(`site/abouts`),
        // this.$axios.get(`site/sliders`),
        // this.$axios.get(`site/categories`),
        // this.$axios.get(`site/services`),
        // this.$axios.get(`site/offers`),
        // this.$axios.get(`site/doctors`),
        // this.$axios.get(`site/testimonials`),
        // this.$axios.get(`site/blogs`),
        // this.$axios.get(`site/custom_pages`),
        // this.$axios.get(`site/contact_info`),
        // this.$axios.get(`site/visions`),
        // this.$axios.get(`site/values`),
        // this.$axios.get(`site/messages`),
        // this.$axios.get(`site/goals`),
        // this.$axios.get(`site/settings`),
        // this.$axios.get(`site/active_site_models`),
        // this.$axios.get(`site/marketing_tools`),
      ]);
      // Commit the data to the store
      commit('SET_DATA', {
        // hero_section,
        // abouts,
        // sliders,
        // categories,
        // services,
        // offers,
        // doctors,
        // testimonials,
        // blogs,
        // custom_pages,
        // contact_info,
        // visions,
        // values,
        // messages,
        // goals,
        // settings,
        // active_site_models,
        // marketing_tools,
      });
      commit('SET_LOADING', false);
    } catch (error) {
      console.error('Error fetching home data:', error);
    }
  },
};

export const getters = {
  getIsLoading(state) {
    return state.loading;
  },
  getHomeData(state) {
    return state.homeData;
  },

  getSeoPages(state) {
    return function (pageName) {
      const currentLocale = this.$i18n.locale;
      const seoPages = state.homeData.seo_pages;
      const localizedData = seoPages.reduce((obj, page) => {
        const translations = page.translations[currentLocale];
        if (translations) {
          obj[page.page_name] = translations;
        }
        return obj;
      }, {});

      return localizedData[pageName] || null;
    };
  },
};
