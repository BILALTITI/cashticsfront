<template>
  <client-only>
    <div v-if="clientSecret" class="stripe-card-wrapper">
      <stripe-element-payment
        ref="paymentRef"
        :pk="pk"
        :elements-options="elementsOptions"
        :confirm-params="confirmParams"
        @element-ready="onElementReady"
        @element-change="onElementChange"
      />

      <div v-if="errorMessage" class="error-message">
        <p class="text-sm">{{ errorMessage }}</p>
      </div>
      <customButton
        width="bubble-btn w-full mt-3"
        :title="$t(`buttons.PayNow`)"
        :isLoading="isProcessing"
        :disabled="!canSubmit || isProcessing"
        @click="pay"
      />
    </div>
  </client-only>
</template>

<script>
export default {
  components: {
    StripeElementPayment: () => import('@vue-stripe/vue-stripe').then(m => m.StripeElementPayment),
  },

  props: {
    amount: {
      type: Number,
      required: true,
    },
    clientSecret: {
      type: String,
      required: true,
    },
    paymentType: {
      type: String,
      default: 'wallet',
    },
  },

  data() {
    return {
      isProcessing: false,
      isElementReady: false,
      isComplete: false,
      errorMessage: '',
    };
  },

  mounted() {
    // Validate that we have a client secret
    if (!this.clientSecret) {
      console.error('Client secret is missing');
      this.errorMessage = 'Payment initialization failed. Please try again.';
    }

    // Validate Stripe key
    if (!this.pk) {
      console.error('Stripe public key is not configured');
      this.errorMessage = 'Payment system is not configured properly.';
    }
  },

  watch: {
    clientSecret(newVal) {
      if (!newVal) {
        this.errorMessage = 'Payment session expired. Please try again.';
      } else {
        this.errorMessage = '';
      }
    },
  },

  computed: {
    pk() {
      const key = this.$config.STRIPE_PUBLIC_KEY;
      if (!key) {
        console.error('Stripe public key is not configured');
      }
      return key;
    },
    elementsOptions() {
      return {
        clientSecret: this.clientSecret,
        appearance: {
          theme: 'stripe',
        },
      };
    },
    confirmParams() {
      // Handle SSR - use a fallback or check if window exists
      let origin = '';
      if (process.client && typeof window !== 'undefined') {
        origin = window.location.origin;
      } else {
        // Fallback for SSR - use config value
        origin = this.$config.HOST_NAME || 'https://cashtics.com';
      }

      const successPath = this.localePath('/dashboard/checkout/success');
      const fullUrl = `${origin}${successPath}?payment_type=${this.paymentType}`;
      console.log('Stripe return URL:', fullUrl);
      return {
        return_url: fullUrl,
      };
    },
    canSubmit() {
      return this.isElementReady && this.isComplete && !!this.pk;
    },
  },

  methods: {
    onElementReady() {
      this.isElementReady = true;
      console.log('Stripe element is ready');
    },

    onElementChange(event) {
      if (!event) return;

      this.isComplete = event.complete || false;
      this.errorMessage = event.error && event.error.message ? event.error.message : '';
    },

    async pay(event) {
      if (event && event.preventDefault) {
        event.preventDefault();
      }

      // Prevent multiple submissions
      if (this.isProcessing) return;

      // Check basic requirements
      if (!this.isElementReady || !this.isComplete || !this.pk) {
        return;
      }

      // Check if payment ref exists
      if (!this.$refs.paymentRef) {
        this.errorMessage = 'Payment form is not ready. Please refresh and try again.';
        return;
      }

      try {
        this.isProcessing = true;
        this.errorMessage = '';

        // Wait for next tick to ensure UI updates with loading state
        await this.$nextTick();

        console.log('Submitting payment to Stripe...');
        const result = await this.$refs.paymentRef.submit();
        console.log('Payment submission result:', result);

        if (result && result.error) {
          console.error('Stripe payment error:', result.error);
          this.errorMessage = this.getErrorMessage(result.error);
          this.$toast?.error(this.errorMessage);
          this.$emit('payment-error', result.error);
          this.isProcessing = false;
        } else {
          // Payment successful - Stripe will handle the redirect
          console.log('Payment successful, waiting for Stripe redirect...');
          this.$emit('payment-success', result);
          // Keep isProcessing true while Stripe redirects
        }
      } catch (err) {
        console.error('Payment error:', err);
        this.errorMessage = 'An unexpected error occurred. Please try again.';
        this.$toast?.error(this.errorMessage);
        this.isProcessing = false;
      }
    },

    getErrorMessage(error) {
      const messages = {
        card_declined: 'Your card was declined. Please try another card.',
        expired_card: 'Your card has expired. Please use a different card.',
        incorrect_cvc: 'The security code is incorrect.',
        incorrect_number: 'The card number is incorrect.',
        insufficient_funds: 'Insufficient funds. Please use a different card.',
        processing_error: 'An error occurred while processing your card.',
      };
      return messages[error.code] || error.message || 'Payment failed. Please try again.';
    },
  },
};
</script>

<style scoped>
.stripe-card-wrapper {
  width: 100%;
}

.error-message {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
  padding: 12px 16px;
  border-radius: 0.375rem;
  margin-top: 12px;
}

.pay-button {
  width: 100%;
  background-color: var(--primary, #004225);
  color: white;
  padding: 12px 16px;
  margin-top: 12px;
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.2s;
}

.pay-button:hover:not(:disabled) {
  opacity: 0.9;
}

.pay-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pay-button.processing {
  opacity: 0.7;
}
</style>
