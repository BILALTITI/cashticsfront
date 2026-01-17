<template>
  <footer
    class="w-full lg:py-14 pt-10 pb-[100px] relative z-10 bg-cover bg-no-repeat bg-center lg:rounded-4xl rounded-xl overflow-hidden"
    style="background-image: url('/img/works/footer.svg')"
  >
    <div class="container">
      <div
        class="lg:w-3/4 w-full mx-auto flex flex-col justify-center items-center content-center text-center lg:gap-10 gap-5"
      >
        <nuxt-link :to="localePath({ path: `/` })">
          <img
            src="/img/logo/logo.svg"
            class="w-[160px] h-[40px] object-contain"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </nuxt-link>

        <p class="text-gray lg:text-2xl text-base font-normal">
          {{ $t(`app.description`) }}
        </p>

        <ul class="social-media flex items-center content-center lg:gap-4 gap-2">
          <li
            v-for="(social, index) in socialLinks"
            :key="index"
            class="block social-media-item"
          >
            <a
              :href="social.link"
              target="_blank"
              class="lg:w-[32px] w-[24px] lg:h-[32px] h-[24px] bg-[#CAD9D3] flex items-center content-center justify-center rounded-full overflow-hidden"
            >
              <img
                :src="social.icon"
                class="lg:w-4 w-3 lg:h-4 h-3 object-contain"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </a>
          </li>
        </ul>
      </div>

      <div
        class="data w-full lg:pt-10 pt-5 lg:mt-10 mt-5 border-t border-gray border-solid"
      >
        <p class="text-primary mb-5 text-center text-base font-medium">
          {{ $t(`intro.WithdrawalMethods`) }}
        </p>

        <div
          class="flex justify-center items-center content-center lg:gap-3 gap-1 flex-wrap"
        >
          <img
            v-for="i in 8"
            :key="i"
            :src="`/img/payments/payment_${i}.svg`"
            class="w-auto h-[35px] object-contain"
            alt="$t(`app.title`)"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {

  data() {
    return {
      socialLinks: [], 
    };
  },

  async mounted() {
    try {
      const response = await this.$axios.$get("/site-socialMedia");
      if (response.status && response.data) {
        this.socialLinks = response.data;
      }
    } catch (error) {
      console.error("Error fetching social media links:", error);
    }
  },
};
</script>

<style lang="scss">
footer {
  .social-media-item a {
    &:hover img {
      animation: fadeInLeft 0.3s linear both;
    }
  }
}
</style>
