<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4"
  >
    <div class="max-w-md w-full">
      <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
        <!-- Failed Icon -->
        <div
          class="w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6"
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
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </div>

        <!-- Failed Message -->
        <h1 class="text-3xl font-bold text-gray-900 mb-3">
          {{
            $i18n.locale === "ar"
              ? "فشل الدفع"
              : "Payment Failed"
          }}
        </h1>
        <p class="text-gray-600 mb-8">
          {{
            $i18n.locale === "ar"
              ? "لم تتم عملية الدفع. يرجى المحاولة مرة أخرى أو التواصل مع الدعم."
              : "Your payment could not be processed. Please try again or contact support."
          }}
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col gap-3">
          <nuxt-link :to="localePath(retryPath)" class="inline-block">
            <button
              class="w-full bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-3 rounded-xl font-medium hover:opacity-90 transition-all duration-300"
            >
              {{ $i18n.locale === "ar" ? "حاول مرة أخرى" : "Try Again" }}
            </button>
          </nuxt-link>
          
          <nuxt-link :to="localePath(backPath)" class="inline-block">
            <button
              class="w-full bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-gray-200 transition-all duration-300"
            >
              {{ backButtonText }}
            </button>
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'checkout-failed',
  scrollToTop: true,
  layout: 'default',

  data() {
    return {
      paymentType: 'wallet',
    };
  },

  computed: {
    retryPath() {
      if (this.paymentType === 'task_creation') {
        return '/dashboard/my-requests/actions';
      }
      if (this.paymentType === 'order_creation') {
        return '/dashboard/celebrities';
      }
      return '/dashboard/wallet/deposit-balance';
    },
    backPath() {
      if (this.paymentType === 'task_creation' || this.paymentType === 'order_creation') {
        return '/dashboard/my-requests';
      }
      return '/dashboard/wallet';
    },
    backButtonText() {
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
  },
};
</script>

<style lang="scss" scoped></style>
