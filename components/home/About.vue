<template>
  <section
    id="about-us"
    class="w-full lg:py-20 py-10 relative z-10"
    style="
      background-image: url('/img/payments/about-pattern.webp');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    "
  >
    <div class="container grid lg:grid-cols-12 grid-cols-1 lg:gap-5">
      <div class="lg:col-start-1 lg:col-end-6">
        <div class="image-contain w-full lg:h-[600px] h-[400px] imageAnimate">
          <img
            src="/img/payments/about.webp"
            class="w-full h-full object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>
      </div>

      <div class="lg:col-start-6 lg:col-end-13 flex flex-col lg:gap-[60px] gap-[20px]">
        <div class="data">
          <h2 class="text-primary lg:text-3xl lg:mb-7 mb-4 text-2xl font-bold">
            {{ $t(`about.subtitle`) }}
          </h2>

          <p class="text-semiDark lg:text-5xl text-2xl font-bold">
            {{ $t(`about.title`) }}
          </p>
        </div>

        <p class="text-gray lg:text-2xl text-base font-noraml">
          {{ $t(`about.description`) }}
        </p>

        <nuxt-link :to="localePath(`/auth/login`)" class="lg:w-[250px] w-[180px]">
          <customButton
            width="primary-btn w-full"
            img="/img/icons/arrow.svg"
            :title="$t(`buttons.StartEarningToday`)"
          />
        </nuxt-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {};
</script>
