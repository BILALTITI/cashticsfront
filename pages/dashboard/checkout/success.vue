<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4"
  >
    <div class="max-w-md w-full">
      <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
        <!-- Success Icon -->
        <div
          class="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow"
        >
          <svg
            class="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
        </div>

        <!-- Success Message -->
        <h1 class="text-3xl font-bold text-gray-900 mb-3">
          {{
            $i18n.locale === "ar"
              ? "تم الدفع بنجاح"
              : "Payment Successfully Completed!"
          }}
        </h1>
        <p class="text-gray-600 mb-8">
          {{ successMessage }}
        </p>

        <!-- Loading Spinner -->
        <div v-if="isConfirming" class="flex justify-center mb-4">
          <div class="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        <!-- Back Button -->
        <nuxt-link :to="localePath(redirectPath)" class="inline-block">
          <button
            class="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-xl font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300"
          >
            {{ buttonText }}
          </button>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "checkout-success",
  scrollToTop: true,
  layout: "default",

  data() {
    return {
      isConfirming: true,
      paymentType: null, // 'wallet' or 'task_creation'
      hasShownToast: false, // Flag to prevent duplicate toasts
    };
  },

  computed: {
    successMessage() {
      if (this.paymentType === 'task_creation' || this.paymentType === 'order_creation') {
        return this.$i18n.locale === "ar"
          ? "تمت معالجة دفعتك بنجاح. تم إنشاء طلبك."
          : "Your payment has been processed successfully. Your request has been created.";
      }
      return this.$i18n.locale === "ar"
        ? "تمت معالجة دفعتك بنجاح. سيتم تحديث رصيدك قريبًا."
        : "Your payment has been processed successfully. Your balance will be updated shortly.";
    },
    redirectPath() {
      if (this.paymentType === 'task_creation' || this.paymentType === 'order_creation') {
        return '/dashboard/my-requests';
      }
      return '/dashboard/wallet';
    },
    buttonText() {
      if (this.paymentType === 'task_creation' || this.paymentType === 'order_creation') {
        return this.$i18n.locale === "ar" ? "العودة لطلباتي" : "Back to My Requests";
      }
      return this.$i18n.locale === "ar" ? "العودة للمحفظة" : "Back to Wallet";
    },
  },

  mounted() {
    const lang = this.$route.query.lang;
    const type = this.$route.query.type;

    if (lang && this.$i18n.locale !== lang) {
      this.$i18n.setLocale(lang);
    }
    
    // Set payment type from query or default to wallet
    this.paymentType = type || 'wallet';
    
    this.confirmPayment();
  },

  methods: {
    async confirmPayment() {
      // Support both Stripe Checkout session_id and Payment Intent
      const sessionId = this.$route.query.session_id;
      const paymentIntentId =
        this.$route.query.payment_intent || this.$route.query.payment_intent_id;

      if (!sessionId && !paymentIntentId) {
        this.isConfirming = false;
        // Still show success page, backend may have already processed via webhook
        return;
      }

      try {
        const payload = {};
        if (sessionId) {
          payload.session_id = sessionId;
        }
        if (paymentIntentId) {
          payload.payment_intent_id = paymentIntentId;
        }

        // Use appropriate confirm endpoint based on type
        // For order_creation, the backend handles confirmation via Stripe webhooks
        if (this.paymentType === 'order_creation') {
          this.isConfirming = false;
          return;
        }
        
        let confirmEndpoint = '/wallet/confirm';
        if (this.paymentType === 'task_creation') {
          confirmEndpoint = '/confirm-payment';
        }

        const { data } = await this.$axios.post(confirmEndpoint, payload);

        if (data.status) {
          // Show toast only once
          if (!this.hasShownToast) {
            this.hasShownToast = true;
            this.$toast.success(
              this.$i18n.locale === "ar"
                ? "تم تأكيد الدفع بنجاح"
                : "Payment confirmed successfully"
            );
          }
        } else if (!this.hasShownToast) {
          this.hasShownToast = true;
          this.$toast.error(data.message || "Payment confirmation failed");
        }
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.message ||
          "Payment confirmation failed";
        console.error("Payment confirmation error:", error);
        // Don't show error toast - webhook may have already handled it
      } finally {
        this.isConfirming = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@keyframes bounce-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}
</style>
