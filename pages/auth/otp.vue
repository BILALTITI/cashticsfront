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
        {{ $t(`pages.verifyYourEmail`) }}
      </h1>
    </div>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <img
        src="/img/icons/otp.svg"
        class="w-[160px] h-[160px] object-contain block mx-auto lg:mb-10 mb-6"
        loading="lazy"
        :alt="$t(`app.title`)"
      />

      <p class="lg:text-base text-sm font-medium text-semiDark mb-5">
        {{ $t(`verifyYourEmail.desc`) }}
      </p>

      <button @click="goBack()" class="flex items-center content-center gap-2">
        <p class="lg:text-base text-sm font-medium text-semiDark -mt-1">
          {{ email }}
        </p>

        <img
          src="/img/forms/edit.svg"
          class="w-6 h-6 object-contain block"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>

      <p
        class="text-semiDark lg:text-2xl text-xl font-bold lg:my-10 my-5 text-center"
      >
        {{ $t(`verifyYourEmail.EnterOTP`) }}
      </p>

      <form action="" class="flex flex-col">
        <div
          class="flex items-center content-center gap-3 justify-center lg:mb-10 mb-5 rtl:flex-row-reverse"
        >
          <input
            v-for="(digit, index) in otp"
            :key="index"
            :ref="(el) => setOtpRef(el, index)"
            v-model="otp[index]"
            type="number"
            min="0"
            class="w-[44px] h-[44px] bg-[#F3F8F6] rounded-full text-center text-dark font-normal text-base transition-all"
            :class="{ 'border border-red-500': isOtpInvalid }"
            maxlength="1"
            @input="moveToNext(index, $event)"
            @keydown.backspace="moveToPrev(index, $event)"
            @paste="handlePaste"
          />
        </div>

        <customButton
          width="w-full"
          :title="$t(`buttons.continue`)"
          :isLoading="isSubmitting"
          @click="submitOTP"
          type="button"
        />

        <p
          v-html="$t(`verifyYourEmail.checkeEmail`)"
          class="text-gray text-base font-normal lg:mt-10 mt-5 mb-5"
        ></p>

        <div class="resend-container flex items-center content-center gap-2">
          <div class="countdown-container w-fit">
            <div
              class="progress-circle"
              id="progress-circle"
              :style="{ background: progressStyle }"
            ></div>
            <div class="countdown-number" id="countdown-number">
              {{ countdown }}
            </div>
          </div>

          <button :disabled="countdown > 0" @click.prevent="resendOTP">
            <span
              v-html="$t(`verifyYourEmail.DidnReceiveCode`)"
              class="text-base font-normal text-gray"
            ></span>
          </button>
        </div>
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
      otpLength: 6,
      otp: Array(6).fill(""),
      countdown: 30,
      timer: null,
      isOtpInvalid: false,
      otpInputs: [],
      progressStyle: "conic-gradient(#004225 0deg, #ddd 0deg)",
      email: "",
      lastErrorMessage: "",
    };
  },

  watch: {
    countdown(newVal) {
      let angle = (newVal / 30) * 360;
      this.progressStyle = `conic-gradient(#004225 ${angle}deg, #ddd 0deg)`;
    },
  },

  methods: {
    setOtpRef(el, index) {
      if (el && !this.otpInputs[index]) {
        this.$set(this.otpInputs, index, el);
      }
    },

    moveToNext(index, event) {
      if (event.target.value && index < this.otpLength - 1) {
        this.otpInputs[index + 1]?.focus();
      }
    },

    moveToPrev(index, event) {
      if (!event.target.value && index > 0) {
        this.otpInputs[index - 1]?.focus();
      }
    },

    handlePaste(event) {
      let pasteData = event.clipboardData.getData("text").trim();
      if (/^\d{6}$/.test(pasteData)) {
        this.otp = pasteData.split("");
        this.$nextTick(() => {
          this.otpInputs[this.otpLength - 1]?.blur();
          this.submitOTP();
        });
      }
      event.preventDefault();
    },

    showError(message) {
      if (this.lastErrorMessage !== message) {
        this.lastErrorMessage = message;
        this.$toast?.error(message);
        setTimeout(() => {
          this.lastErrorMessage = "";
        }, 2000);
      }
    },

    async submitOTP() {
      if (this.otp.includes("") || this.otp.length !== this.otpLength) {
        this.isOtpInvalid = true;
        return;
      }

      this.isOtpInvalid = false;
      this.isSubmitting = true;

      try {
        const otpCode = this.otp.join(""); // دمج أرقام OTP
        const payload = {
          email: this.email,
          otp: otpCode,
        };

        console.log("Sending to /verify-otp:", payload);

        const response = await this.$axios.post("/verify-otp", payload);

        // ✅ إظهار رسالة النجاح من API
        if (response.data?.message) {
          this.$toast?.success(response.data.message);
        }

        if (response.data?.data?.user_id) {
          localStorage.setItem("user_id", response.data.data.user_id);
        }

        // التوجيه بناءً على حالة المصدر
        const source = this.$route.query.source;
        let nextPage = "/auth/set-new-password";
        if (source === "register") {
          nextPage = "/auth/complete-register";
        }
        this.$router.push(
          this.localePath({
            path: nextPage,
            query: { uid: response.data.data.user_id },
          })
        );
      } catch (error) {
        console.error("OTP verification error:", error);

        if (error.response) {
          const errorData = error.response.data;
          this.showError(errorData.message || "OTP verification failed");

          if (errorData.errors?.email) {
            this.isOtpInvalid = true;
          }
        } else {
          this.showError("Network error. Please try again.");
        }

        this.isSubmitting = false;
      } finally {
        this.isSubmitting = false;
      }
    },

    async resendOTP() {
      if (!this.email) {
        this.$toast?.error(
          this.$t("errors.EmailNotFound") || "Email not found"
        );
        return;
      }

      try {
        // ✅ استدعاء API إعادة الإرسال
        const response = await this.$axios.post("/Resend-otp", {
          email: this.email,
        });

        if (response.data.status) {
          // ✅ عرض رسالة النجاح القادمة من API
          this.$toast?.success(
            response.data.message || "OTP sent successfully"
          );
        } else {
          this.$toast?.error(response.data.message || "Failed to resend OTP");
        }

        // ✅ إعادة تهيئة الـ OTP inputs
        this.otp = Array(this.otpLength).fill("");
        this.otpInputs.forEach((input) => (input.value = ""));
        this.isOtpInvalid = false;

        // ✅ إعادة ضبط العداد
        this.countdown = 30;
        this.startTimer();
      } catch (error) {
        console.error("Resend OTP error:", error);
        this.showError("Network error. Please try again.");
      }
    },

    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.countdown > 0) {
          this.countdown--;
        } else {
          clearInterval(this.timer);
        }
      }, 1000);
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },
  },

  mounted() {
    // ✅ تحديد الايميل حسب المصدر
    const source = this.$route.query.source;

    if (source === "register") {
      this.email = localStorage.getItem("register_email") || "";
    } else {
      this.email = localStorage.getItem("reset_email") || "";
    }

    this.$nextTick(() => {
      this.startTimer();
    });
  },

  beforeDestroy() {
    clearInterval(this.timer);
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`pages.verifyYourEmail`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12),
    0px -12px 32px rgba(112, 144, 176, 0.12);

  .countdown-container {
    position: relative;

    .progress-circle {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: conic-gradient(#004225 0deg, #004225 0deg, #ddd 0deg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: bold;
      color: var(--primary);
      position: relative;
    }

    .progress-circle::after {
      content: "";
      position: absolute;
      width: 80%;
      height: 80%;
      background: white;
      border-radius: 50%;
    }

    .countdown-number {
      position: absolute;
      font-size: 10px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-weight: bold;
      color: var(--primary);
    }
  }
}
</style>
