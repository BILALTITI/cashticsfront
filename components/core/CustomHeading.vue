<template>
  <div class="flex items-center content-center gap-[10px] lg:mb-5 mb-4">
    <img
      v-if="image"
      :src="image"
      class="w-6 h-6 object-contain block"
      loading="lazy"
      style="filter: var(--primary-filter);"
      :alt="$t(`app.title`)"
    />

    <h1 class="text-semiDark lg:text-2xl text-lg font-bold">
      {{ title }}
    </h1>
  </div>
</template>

<script>
export default {
  props: {
    image: {
      typeof: String,
      required: false,
    },
    title: {
      typeof: String,
      required: true,
    },
  },
};
</script>

<style lang="scss"></style>
