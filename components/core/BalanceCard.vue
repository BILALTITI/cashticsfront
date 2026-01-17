<template>
  <div
    :class="`balance-box w-full p-2 rounded-full border border-[#E7EDED] flex items-center content-center justify-between gap-4 ${noHover}`"
  >
    <div class="icon lg:w-[60px] w-[40px] lg:h-[60px] h-[40px] flex">
      <img
        :src="img"
        loading="lazy"
        class="w-full h-full object-contain block"
        :alt="$t(`app.title`)"
      />
    </div>

    <div
      class="contain flex items-center content-center justify-between flex-wrap"
    >
      <div class="data w-fit">
        <p class="price lg:text-[28px] text-lg font-bold mb-1 text-semiDark">
          {{ money }}
        </p>

        <span class="text-[#222222] text-sm font-normal">
          {{ title }}
        </span>
      </div>

      <slot name="button" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    img: {
      typeof: String,
      required: true,
    },
    money: {
      typeof: String,
      required: true,
    },
    title: {
      typeof: String,
      required: true,
    },
    noHover: {
      typeof: String,
      required: false,
    },
  },
};
</script>

<style lang="scss" scoped>
.balance-box {
  transition: all 0.3s linear;

  .contain {
    width: calc(100% - 60px);

    @media (max-width: 992px) {
      width: calc(100% - 40px);
    }
  }

  &.noHover {
    border-radius: 10px;

    &:hover {
      transform: translateY(0px);
    }
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0px 0px 10px rgba($color: #004225, $alpha: 0.1);

    p {
      color: var(--primary);
    }
  }
}
</style>
