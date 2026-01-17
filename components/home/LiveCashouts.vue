<template>
  <section id="overview" class="live-cashouts w-full lg:pb-20 pb-10 relative">
    <div class="container">
      <div
        class="contain w-full lg:p-10 p-3 bg-primary lg:rounded-3xl rounded-xl grid lg:grid-cols-2 grid-cols-1 lg:gap-6 gap-4"
      >
        <div
          class="data w-full lg:h-full h-[300px] rounded-xl bg-light flex flex-col justify-center items-center content-center bg-cover bg-no-repeat bg-center text-center lg:gap-10 gap-4"
          style="background-image: url('/img/payments/checkout.png')"
        >
          <p class="text-dark lg:text-2xl text-base">
            {{ $t(`Cashouts.ThisMonthUsersCashedOut`) }}
          </p>

          <p class="text-primary lg:text-3xl text-xl font-bold">$ 5,315.35</p>
        </div>

        <div class="list">
          <h2 class="text-light lg:text-3xl text-lg font-bold lg:mb-5 mb-3">
            {{ $t(`Cashouts.LiveCashouts`) }}
          </h2>

          <ul class="list flex flex-col gap-5">
            <li
              v-for="(item, i) in cashouts"
              :key="i"
              class="w-full lg:p-4 py-1 px-2 rounded-[50px] bg-light bg-opacity-10 flex items-center content-center lg:gap-3 gap-2"
            >
              <img
                :src="item.img"
                :alt="$t(`app.title`)"
                loading="lazy"
                class="lg:w-[50px] lg:h-[50px] w-[35px] h-[35px] object-cover rounded-full"
              />

              <h2 class="text-light lg:text-base text-sm font-bold">
                {{ item.name }}

                <span class="text-gray lg:text-base text-sm block lg:mt-3 mt-[1px]">
                  {{ item.time }}
                </span>
              </h2>

              <p
                class="lg:text-base text-sm text-[#FFB000] font-bold ltr:ml-auto rtl:mr-auto ltr:pr-2 rtl:pl-2"
              >
                {{ item.amount }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      cashouts: [
        {
          img: '/icon.png',
          name: 'James Tiago',
          time: '2 min ago',
          amount: '$100',
        },
        {
          img: '/icon.png',
          name: 'James Tiago',
          time: '2 min ago',
          amount: '$100',
        },
        {
          img: '/icon.png',
          name: 'James Tiago',
          time: '2 min ago',
          amount: '$100',
        },
      ],
    };
  },
};
</script>

<style lang="scss">
.live-cashouts {
  .list {
  }
}
</style>
