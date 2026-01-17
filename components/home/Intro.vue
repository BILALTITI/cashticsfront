<template>
  <header
    id="speakers"
    class="w-full lg:pt-[250px] relative z-10 bg-contain bg-no-repeat bg-center pt-[57px]"
    style="background-image: url('/img/payments/intro_pattern.webp')"
  >
    <div class="container grid lg:grid-cols-12 grid-cols-1 lg:gap-5">
      <div
        class="lg:col-start-1 lg:col-end-7 flex flex-col justify-center lg:gap-[60px] gap-[15px] lg:order-1 order-2"
      >
        <h1 class="text-semiDark ltr:lg:text-5xl rtl:lg:text-4xl text-2xl font-bold">
          {{ $t(`intro.title`) + ' ' }}

          <span class="text-primary"> {{ $t(`app.title`) }}! </span>
        </h1>

        <p class="text-gray lg:text-2xl text-base font-normal">
          {{ $t(`intro.description`) }}
        </p>

        <nuxt-link :to="localePath(`/auth/login`)" class="lg:w-[250px] w-[180px]">
          <customButton
            width="primary-btn w-full"
            img="/img/icons/arrow.svg"
            :title="$t(`buttons.StartEarningToday`)"
          />
        </nuxt-link>

        <div class="data">
          <p class="text-primary mb-5 text-base font-medium">
            {{ $t(`intro.WithdrawalMethods`) }}
          </p>

          <div class="flex items-center content-center lg:gap-3 gap-1 flex-wrap">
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

      <div class="lg:col-start-7 lg:col-end-13 lg:order-2 order-1">
        <div class="w-full lg:h-[600px] h-[300px] imageAnimate">
          <img
            src="/img/payments/intro.svg"
            class="w-full h-full object-contain lg:ltr:object-right lg:rtl:object-left object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,
};
</script>

<style lang="scss"></style>
