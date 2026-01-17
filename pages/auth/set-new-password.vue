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
        {{ $t(`pages.SetANewPassword`) }}
      </h1>
    </div>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <form action="" class="flex flex-col gap-4">
        <inputField
          placeholder="******"
          :labelName="$t(`inputs.NewPassword`)"
          type="password"
          v-model="newPassword"
          :errorMessage="errors.password ? errors.password[0] : ''"
        />

        <inputField
          placeholder="******"
          :labelName="$t(`inputs.ConfirmNewPassword`)"
          type="password"
          v-model="password_confirmation"
          :errorMessage="
            errors.password_confirmation ? errors.password_confirmation[0] : ''
          "
        />

        <customButton
          width="w-full"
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
      rememberMe: false,
      isSubmitting: false,
      password_confirmation: "",
      newPassword: "",
      errors: {},
    };
  },

  methods: {
    async submitData() {
      this.isSubmitting = true;
      this.errors = {};

      const email = localStorage.getItem("reset_email");
      const password = this.newPassword;
      const password_confirmation = this.password_confirmation;

      try {
        const response = await this.$axios.post("/change_password", {
          email,
          password,
          password_confirmation,
        });

        // لو النجاح
        localStorage.removeItem("reset_email");
        this.$router.push(this.localePath("/auth/login"));
      } catch (error) {
        if (error.response && error.response.data.errors) {
          this.errors = error.response.data.errors; // حفظ رسائل الأخطاء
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
    return { title: this.$t(`pages.SetANewPassword`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12),
    0px -12px 32px rgba(112, 144, 176, 0.12);
}
</style>
