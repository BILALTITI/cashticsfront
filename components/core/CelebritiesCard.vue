<template>
  <nuxt-link
    :to="localePath(`/dashboard/celebrities/${uuid}/profile`)"
    class="celebrities-card w-full rounded-t-full border border-[#E7EDED] bg-[#FDFFFF] p-2 text-center rounded-b-xl"
  >
    <div class="user-img lg:w-[100px] lg:h-[100px] w-[120px] h-[120px] rounded-full overflow-hidden mx-auto">
      <img
        :src="image"
        class="w-full h-full object-cover block"
        loading="lazy"
        :alt="$t(`app.title`)"
      />
    </div>

    <h1 class="text-semiDark my-2 lg:text-base text-sm font-bold truncate max-w-full px-1" :title="name">
      {{ name }}
    </h1>

    <div class="country flex items-center content-center justify-center gap-1">
      <span class="text-dark lg:text-lg text-[12px] font-bold">
        {{ flag }}
      </span>

      <span class="text-semiDark text-[10px] font-normal">
        {{ country }}
      </span>
    </div>

    <div class="socials flex justify-center gap-2 mt-2">
      <div
        v-for="(social, index) in formattedSocials.slice(0, 3)"
        :key="index"
        class="w-[34px] h-12 flex flex-col items-center justify-center rounded-t-full rounded-b-[32px] border border-[#E7EDED] p-1 gap-2"
      >
        <img
          :src="getSocialIcon(social.name)"
          class="w-4 h-4 object-contain block"
          :alt="social.name"
        />
        <span class="text-[8px] font-bold text-gray">
          {{ social.value }}
        </span>
      </div>
    </div>
  </nuxt-link>
</template>

<script>
export default {
  props: {
    id: Number,
    uuid: { type: String, required: true },
    image: String,
    name: String,
    flag: String,
    country: String,
    socials: Object,
  },
  computed: {
    formattedSocials() {
      return Object.entries(this.socials).map(([key, value]) => ({
        name: key,
        value: value,
      }));
    },
  },
  methods: {
    getSocialIcon(name) {
      const icons = {
        facebook: "/img/forms/facebook.svg",
        instagram: "/img/forms/instagram.svg",
        tiktok: "/img/forms/tiktok.svg",
        snapchat: "/img/forms/snapchat.svg",
        twitter: "/img/forms/x.svg",
        youtube: "/img/forms/youtube.svg",
      };
      return icons[name] || "/img/forms/x.svg";
    },
  },
};
</script>

<style lang="scss">
  .celebrities-card {
    transition: all .3s linear;

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0px 0px 4px rgba($color: #004225, $alpha: 0.1);

      h1 {
        color: var(--primary);
      }
    }
  }
</style>
