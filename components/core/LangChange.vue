<template>
  <nuxt-link
    :to="switchLocalePath($i18n.locale === 'en' ? 'ar' : 'en')"
    class="w-[84px] h-[40px] bg-[#F8FAFA] rounded-full flex items-center content-center justify-between p-1 language-shape relative z-10 overflow-hidden"
    :class="$i18n.locale === `en` ? `after:left-1` : `after:left-1`"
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
  </nuxt-link>
</template>

<script>
export default {
  computed: {
  }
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
