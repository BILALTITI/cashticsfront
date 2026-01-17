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
        {{ $t(`pages.ResetPassword`) }}
      </h1>
    </div>

    <p
      class="text-base font-medium text-gray lg:mb-7 mb-4 text-center lg:w-3/4 w-full mx-auto"
    >
      {{ $t(`reset.desc`) }}
    </p>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <form  class="flex flex-col gap-4" @submit="submitData($event)">
        <inputField
          icon="email"
          :placeholder="$t(`placeholder.emailEx`)"
          :labelName="$t(`inputs.EmailAddress`)"
          type="email"
          v-model="email"
          :errorMessage="emailError"
        />

        <customButton
          width="w-full"
          :title="$t(`buttons.continue`)"
          :isLoading="isSubmitting"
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
      email: "",
      emailError: "",
    };
  },

  methods: {
    async submitData(e) {
      e.preventDefault();
      this.isSubmitting = true;
      this.emailError = "";

      try {
        const res = await this.$axios.post("/forget_password", {
          email: this.email,
        });

        if (res.data?.status) {
          // ✅ لو تم بنجاح نخزن الإيميل
          localStorage.setItem("reset_email", this.email);

          this.$toast?.success(res.data.message || "Check your email for OTP");
          this.$router.push(this.localePath("/auth/otp"));
        } else {
          // ✅ لو السيرفر رجع رسالة خطأ
          this.emailError = res.data?.errors?.email?.[0] || res.data.message;
          this.$toast?.error(this.emailError);
        }
      } catch (err) {
        this.$toast?.error("Network error");
      } finally {
        this.isSubmitting = false;
      }
    },

    goBack() {
      if (window.history.length > 1) window.history.back();
      else this.$router.push(this.localePath("/"));
    },
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`pages.ResetPassword`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12),
    0px -12px 32px rgba(112, 144, 176, 0.12);
}
</style>
