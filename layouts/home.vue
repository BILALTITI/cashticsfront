<template>
  <div class="h-screen min-h-screen">
    <home-header />

    <nuxt />

    <HomeFooter />
  </div>
</template>

<script>
import Cookies from 'js-cookie';

export default {
  components: {
    homeHeader: () => import(`@/components/home/home-header`),
    HomeFooter: () => import(`@/components/home/home-footer`),
  },

  created() {
    this.$store.dispatch('home/getData');
  },

  async mounted() {
    if (process.client) {
      Cookies.set(`_source`, this.$route.query._source);
    }
    await this.$store.dispatch('auth/initAuth');
  },

  head() {
    const head = {
      titleTemplate: `%s - ${this.$t(`app.title`)}`,
      htmlAttrs: { lang: this.$i18n.locale, dir: this.$t(`app.dir`) },
      bodyAttrs: { class: `${this.$t(`app.dir`)} font-body` },
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.$t(`app.description`),
        },
      ],
    };

    return head;
  },

  computed: {
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
  },
};
</script>
