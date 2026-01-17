<template>
  <section
    class="w-full lg:py-[100px] py-[50px] lg:px-[60px] px-[30px] relative flex flex-col justify-center items-center content-center gap-4 text-center bg-[#F8FAFA] rounded-2xl"
  >
    <img
      src="/img/no-data.svg"
      class="w-[300px] h-[200px] object-contain"
      loading="lazy"
      :alt="$t(`app.title`)"
    />

    <h2 class="text-gray lg:text-2xl text-base font-bold">
      {{ $i18n.locale === `ar` ? `لا يوجد بيانات` : `No Data Yet` }}
    </h2>
  </section>
</template>

<script>
export default {};
</script>
