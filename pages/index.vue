<template>
  <div>
    <HomeIntro />
    <HomeAbout />
    <HomeWorks />
    <HomeLiveCashouts />
    <HomeReview :key="$i18n.locale" />
  </div>
</template>

<script>
// import CallToAction from "../components/core/call-to-action.vue";

export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    // HomeContact,
  },

  data() {
    return {};
  },

  computed: {
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
  },

  head() {
    return { title: this.$t(`pages.HomePage`) };
  },
};
</script>
