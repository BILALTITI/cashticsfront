<template>
  <div
    class="w-full lg:p-24 py-10 px-5 bg-[#F8FAFA] lg:rounded-[32px] rounded-2xl relative z-10 grid lg:grid-cols-5 grid-cols-1 gap-5"
  >
    <div
      class="image-contain lg:col-start-1 lg:col-end-2 w-full lg:h-[200px] h-[150px]"
    >
      <img
        src="/img/notCelebrities.svg"
        class="w-full h-full object-contain block"
        loading="lazy"
        :alt="$t(`app.title`)"
      />
    </div>

    <div class="contain lg:col-start-2 lg:col-end-6 w-full h-full flex flex-col justify-center">
      <h1 class="text-semiDark lg:text-2xl text-xl font-bold mb-2">
       {{ 
          $i18n.locale === `ar` ? `عذرًا، هذه الميزة مفعّلة فقط لحسابات المشاهير.` : `Sorry, this feature is only enabled for celebrities accounts.`
        }}
      </h1>

      <p class="text-gray text-base font-normal">
        {{ 
          $i18n.locale === `ar` ? `لكي يصبح حسابك حساب مشهور، يجب أن يكون لديك 100,000 متابع أو أكثر على منصة واحدة على الأقل.` : `In order for your account to become a Celebrity account, you must have 100,000 followers or more on at least one platform.`
        }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
};
</script>

<style lang="scss"></style>
