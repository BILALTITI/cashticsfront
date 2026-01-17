<template>
  <div
    class="task-card w-full bg-[#FDFFFF] lg:rounded-[20px] rounded-xl border border-[#E7EDED] p-2"
  >
    <div
      class="image-contain w-full h-[140px] lg:rounded-xl rounded-md relative overflow-hidden z-10"
    >
      <button
        @click="toggleFavorite"
        class="heart-button w-7 h-7 bg-[#E7EDED] rounded-full flex items-center content-center justify-center absolute top-0 ltr:left-0 rtl:right-0"
      >
        <img
          :src="
            isFavorite
              ? '/img/icons/heart-fill.svg'
              : '/img/icons/heart-outline.svg'
          "
          class="w-1/2 h-1/2 object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>

      <img
        :src="image"
        class="w-full h-full object-contain bg-light block"
        loading="lazy"
        :alt="$t(`app.title`)"
      />
    </div>

    <div class="contain w-full lg:pt-[10px] pt-1">
      <h1 class="lg:text-base text-sm font-bold text-semiDark mb-[10px]">
        {{ title }}
      </h1>

      <div
        class="progress-container w-full h-[5px] bg-[#E7EDED] relative z-10 rounded-full"
      >
        <div
          class="progress-bar absolute top-0 ltr:left-0 rtl:right-0 h-full bg-primary rounded-full"
          :style="{ width: progressPercentage + '%' }"
        ></div>
      </div>

      <div
        class="progress-text flex items-center content-center justify-between mt-1"
      >
        <span class="text-gray text-[8px] font-normal">
          {{ $t(`home.TotalNumberRequired`) }}
        </span>

        <strong class="text-dark font-bold lg:text-sm text-xs"
          >{{ current }}/{{ total }}</strong
        >
      </div>

      <div
        class="flex items-center content-center justify-between py-[10px] border-b border-[#E7EDED]"
      >
        <span class="text-dark text-xs font-normal">
          {{ $t(`home.TotalEarning`) }}
        </span>

        <strong class="text-primary font-bold text-sm">
          $ {{ price }}
        </strong>
      </div>

      <nuxt-link :to="localePath({ path: `/dashboard/submitted-tasks/${id}/task-details` })" class="mt-[10px] block">
        <customButton
          width="w-full"
          :title="$t(`buttons.EarnNow`)"
          img="/img/icons/arrow.svg"
        />
      </nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    id: Number,
    image: String,
    isFav: Boolean,
    title: String,
    current: Number,
    total: Number,
    price: Number,
    progressPercentage: Number,
  },
  data() {
    return {
      isFavorite: this.isFav,
    };
  },

  watch: {
    isFav(newValue) {
      this.isFavorite = newValue;
    },
  },
  methods: {
    async toggleFavorite() {
      try {
        this.isFavorite = !this.isFavorite;

        const response = await this.$axios.post(`/wishList-toggle/${this.id}`, {
          favorite: this.isFavorite,
        });

        // عرض الرسالة من API إذا وجدت
        if (response.data && response.data.message) {
          this.$toast.success(response.data.message);
        } else {
          // رسالة افتراضية إذا لم توجد رسالة من API
          this.$toast.success(
            this.isFavorite
              ? this.$t(`buttons.addToWishList`)
              : this.$t(`buttons.removeFromWishList`)
          );
        }
      } catch (error) {
        console.error("Error updating favorite:", error);
        
        // عرض رسالة الخطأ من API إذا وجدت
        if (error.response && error.response.data && error.response.data.message) {
          this.$toast.error(error.response.data.message);
        } else {
          this.$toast.error("حدث خطأ، حاول مرة أخرى!");
        }
        
        // إعادة الحالة إلى ما كانت عليه في حالة الخطأ
        this.isFavorite = !this.isFavorite;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.task-card {
  transition: all 0.3s linear;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0px 0px 4px rgba($color: #004225, $alpha: 0.1);

    h1 {
      color: var(--primary);
    }
  }
}
</style>
