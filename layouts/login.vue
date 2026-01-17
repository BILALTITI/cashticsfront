<template>
  <section
    class="login w-full min-h-[100vh] relative z-10 bg-cover bg-no-repeat pb-[50px]"
    style="background-image: url('/img/backgrounds/login.avif')"
  >
    <div
      class="login-nav w-full flex justify-between items-center content-center absolute top-0 left-0 py-5 lg:px-8 px-4 z-10"
    >
      <nuxt-link
        :to="localePath({ path: `/` })"
        class="w-[198px] h-[40px] flex"
      >
        <img
          src="/img/logo/logo.svg"
          class="w-full h-full object-contain block"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </nuxt-link>

      <button
        class="w-[84px] h-[40px] bg-[#F8FAFA] rounded-full flex items-center content-center justify-between p-1 language-shape relative z-10 overflow-hidden"
        :class="$i18n.locale === `en` ? `after:left-1` : `after:left-1`"
        @click="saveLanguagePreference"
      >
        <span
          class="w-[32px] h-[32px] flex items-center content-center justify-center text-[#868989] text-sm font-medium"
          :class="$i18n.locale === `en` ? `text-light` : `text-[#868989]`"
        >
          EN
        </span>

        <span
          class="w-[32px] h-[32px] flex items-center content-center justify-center text-[#868989] text-sm font-medium"
          :class="$i18n.locale === `ar` ? `text-light` : `text-[#868989]`"
        >
          AR
        </span>
      </button>
    </div>

    <section class="w-full container pt-[140px]">
      <div class="contain lg:w-[500px] w-full mx-auto">
        <nuxt />
      </div>
    </section>
  </section>
</template>

<script>
import Cookies from "js-cookie";

export default {
  mounted() {
    if (process.client) {
      Cookies.set(`_source`, this.$route.query._source);
    }
  },

  created() {
    this.$store.dispatch("home/getData");
  },

  head() {
    const head = {
      titleTemplate: `%s - ${this.$t(`app.title`)}`,
      htmlAttrs: { lang: this.$i18n.locale, dir: this.$t(`app.dir`) },
      bodyAttrs: { class: `${this.$t(`app.dir`)} font-body` },
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.$t(`app.description`),
        },
      ],
    };

    return head;
  },

  methods: {
    saveLanguagePreference() {
      const newLocale = this.$i18n.locale === "en" ? "ar" : "en";
      localStorage.setItem("preferredLanguage", newLocale);

      this.$i18n.setLocale(newLocale).then(() => {
        this.$router.push(this.switchLocalePath(newLocale));
      });
    },
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },
};
</script>

<style lang="scss">
.language-shape {
  &::after {
    content: "";
    position: absolute;
    width: 32px;
    height: 32px;
    background-color: var(--primary);
    top: 4px;
    border-radius: 50%;
    z-index: -1;
  }
}
</style>
