<template>
  <div>
    <div class="flex items-center content-center gap-4 lg:mb-8 mb-5">
      <button @click="goBack()" class="w-[40px] h-[40px] flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>

      <h1 class="lg:text-3xl text-xl font-bold text-semiDark -mt-1">
        {{ $t(`pages.SocialLinks`) }}
      </h1>
    </div>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <div class="steps grid grid-cols-3 gap-[10px] lg:mb-7 mb-4">
        <div class="step w-full h-[5px] bg-primary rounded-full"></div>

        <div class="step w-full h-[5px] bg-primary rounded-full"></div>

        <div class="step w-full h-[5px] bg-primary rounded-full"></div>
      </div>

      <form action="" class="flex flex-col gap-4">
        <div
          v-for="platform in platforms"
          :key="platform.key"
          class="grid grid-cols-3 gap-3"
        >
          <div class="col-start-1 col-end-3">
            <inputField
              v-model="socialLinks[platform.key].link"
              :placeholder="$t(`placeholder.enterLinkHere`)"
              :labelName="$t(`inputs.${platform.key}`)"
              :icon="platform.icon"
              type="url"
              :errorMessage="
                errors[`social_links.${platform.key}.social_link`]
                  ? errors[`social_links.${platform.key}.social_link`][0]
                  : ''
              "
            />
          </div>

          <div class="col-start-3 col-end-4">
            <div class="form-group w-full relative">
              <label class="text-base font-light mb-2 block">
                {{ $t(`inputs.followerNo`) }}
              </label>
              <input
                v-model="socialLinks[platform.key].followers"
                @input="validateFollowers(platform.key, $event)"
                @keypress="preventInvalidChars($event)"
                :placeholder="`00`"
                type="text"
                inputmode="numeric"
                pattern="[0-9kmKM.]*"
                class="w-full h-[48px] rounded-full px-3 text-dark font-normal placeholder:text-gray bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6]"
                :class="{
                  'border-red-500': errors[`social_links.${platform.key}.followers_numbers`],
                }"
              />
              <p
                v-if="errors[`social_links.${platform.key}.followers_numbers`]"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors[`social_links.${platform.key}.followers_numbers`][0] }}
              </p>
            </div>
          </div>
        </div>

        <customButton
          width="w-full"
          class="mt-2"
          :title="$t(`buttons.continue`)"
          :isLoading="isSubmitting"
          @click="submitData"
        />
      </form>
    </div>
  </div>
</template>

<script>
export default {
  layout: `login`,
  scrollToTop: true,

  data() {
    return {
      isSubmitting: false,
      errors: {},
      platforms: [
        { key: "instagram", icon: "instagram" },
        { key: "tiktok", icon: "tiktok" },
        { key: "snapchat", icon: "snapchat" },
        { key: "youtube", icon: "youtube" },
        { key: "facebook", icon: "facebook" },
        { key: "twitter", icon: "x" },
      ],
      socialLinks: {
        instagram: { link: "", followers: "" },
        tiktok: { link: "", followers: "" },
        snapchat: { link: "", followers: "" },
        youtube: { link: "", followers: "" },
        facebook: { link: "", followers: "" },
        twitter: { link: "", followers: "" },
      },
    };
  },

  methods: {
    // منع الحروف غير المسموحة أثناء الكتابة
    preventInvalidChars(event) {
      const char = event.key;
      const allowedChars = /[0-9.kKmM]/;
      if (!allowedChars.test(char) && !event.ctrlKey && !event.metaKey) {
        if (!["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter"].includes(char)) {
          event.preventDefault();
        }
      }
    },

    // التحقق من إدخال عدد المتابعين (أرقام + k و m)
    validateFollowers(platformKey, event) {
      const input = event.target;
      let value = input.value;
      value = value.replace(/[^0-9.kKmM]/g, "");
      
      const hasK = /[kK]/.test(value);
      const hasM = /[mM]/.test(value);
      if (hasK && hasM) {
        if (value.indexOf("k") !== -1 || value.indexOf("K") !== -1) {
          value = value.replace(/[mM]/g, "");
        } else {
          value = value.replace(/[kK]/g, "");
        }
      }
      
      value = value.replace(/[kK]/g, "k").replace(/[mM]/g, "m");
      this.socialLinks[platformKey].followers = value;
      input.value = value;
    },

    // تحويل عدد المتابعين من k/m إلى رقم صحيح
    convertFollowersToNumber(followers) {
      if (!followers || followers === "") return null;
      const value = followers.toString().trim().toLowerCase();
      
      if (value.includes("k")) {
        const num = parseFloat(value.replace("k", ""));
        if (!isNaN(num)) return Math.floor(num * 1000);
      }
      if (value.includes("m")) {
        const num = parseFloat(value.replace("m", ""));
        if (!isNaN(num)) return Math.floor(num * 1000000);
      }
      
      const num = parseFloat(value);
      return !isNaN(num) ? Math.floor(num) : null;
    },

    async submitData() {
      this.isSubmitting = true;

      // بيانات الخطوة الأولى والثانية
      const step1 = JSON.parse(localStorage.getItem("register_step1") || "{}");
      const step2 = JSON.parse(localStorage.getItem("register_step2") || "{}");

      // صيغة social_links المطلوبة
      const social_links = {};
      Object.keys(this.socialLinks).forEach((platform) => {
        const link = this.socialLinks[platform].link;
        const followers = this.socialLinks[platform].followers;
        const followersNumber = this.convertFollowersToNumber(followers);
        
        social_links[platform] = {
          social_link: link,
          followers_numbers: followersNumber !== null ? followersNumber : "",
        };
      });

      // اجمع كل الداتا
      const payload = {
        ...step1,
        ...step2,
        social_links,
      };

      try {
        const response = await this.$axios.post("/register-step-two", payload);

        if (response.data?.status) {
          this.$toast?.success(
            response.data.message || "Registration completed"
          );

          // امسح التخزين بعد التسجيل
          localStorage.removeItem("register_step1");
          localStorage.removeItem("register_step2");

          // روح لصفحة تسجيل الدخول
          this.$router.push(this.localePath("/auth/login"));
        } else {
          this.$toast?.error(
            response.data.message || "Failed to complete registration"
          );
        }
      } catch (err) {
        if (err.response?.data?.errors) {
          this.errors = err.response.data.errors;
        }
      } finally {
        this.isSubmitting = false;
      }
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`pages.SocialLinks`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12),
    0px -12px 32px rgba(112, 144, 176, 0.12);
}
</style>
