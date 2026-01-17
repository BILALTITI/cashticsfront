<template>
  <section id="event-for" class="works w-full lg:py-20 pb-10 relative z-10">
    <div class="container">
      <div class="heading w-full lg:mb-10 mb-5 text-center">
        <h2 class="text-primary lg:text-3xl text-2xl font-bold mb-6">
          {{ $t(`works.title`) }}
        </h2>

        <p class="text-gray text-base font-normal">
          {{ $t(`works.description`) }}
        </p>
      </div>

      <div class="grid lg:grid-cols-3 grid-cols-1 gap-5">
        <div
          v-for="(work, i) in works"
          :key="i"
          class="box box-shadow-shape w-full text-center relative z-10 lg:py-7 py-4 lg:px-4 px-3 bg-light rounded-2xl flex flex-col lg:gap-6 gap-2"
        >
          <img
            :src="`/img/works/work_${i + 1}.svg`"
            class="w-[50px] h-[50px] object-contain mx-auto"
            loading="lazy"
            :alt="$t(`app.title`)"
          />

          <h3 class="text-semiDark lg:text-2xl text-lg font-bold">
            {{ work.title }}
          </h3>

          <p class="text-gray text-base font-normal">
            {{ work.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  computed: {
    works() {
      return [
        {
          title: this.$t(`works.SelectYourTask`),
          description: this.$t(`works.SelectYourTaskDesc`),
        },
        {
          title: this.$t(`works.SubmitTheOrder`),
          description: this.$t(`works.SubmitTheOrderDesc`),
        },
        {
          title: this.$t(`works.EarnMoney`),
          description: this.$t(`works.EarnMoneyDesc`),
        },
      ];
    },
  },
};
</script>

<style lang="scss">
.works .box {
  transition: all 0.3s linear;

  &:hover {
    transform: translateY(-10px);

    h3 {
      color: var(--primary);
    }
  }
}
</style>
