<template>
  <div>
    <div class="border-b border-[#E7EDED] lg:mb-6 mb-5">
      <CustomHeading
        image="/img/side-nav/checkout.svg"
        :title="$t(`pages.checkout`)"
        class="mb-0"
      />
    </div>
    <div class="grid lg:grid-cols-6 grid-cols-1 gap-4">
      <form class="flex flex-col gap-6 lg:col-start-1 lg:col-end-5 lg:order-1 order-2">
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
        >
          <div class="flex items-center content-center justify-between mb-3">
            <h1 class="lg:text-xl text-bae font-normal text-semiDark">
              {{ $t(`inputs.payWithVisa`) }}
            </h1>

            <CustomRadio
              :label="$t(`inputs.use_visa`)"
              :modelValue="method_type"
              @update:modelValue="method_type = $event"
              value="card"
              name="method_type"
            />
          </div>

          <balanceCard img="/img/icons/visa.svg" noHover="noHover" />
        </div>
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
        >
          <div class="flex items-center content-center justify-between mb-3">
            <h1 class="lg:text-xl text-bae font-normal text-semiDark">
              {{ $t(`inputs.PayWithWallet`) }}
            </h1>

            <CustomRadio
              :label="$t(`inputs.useWallet`)"
              :modelValue="method_type"
              @update:modelValue="method_type = $event"
              value="wallet"
              name="method_type"
            />
          </div>

          <balanceCard
            img="/img/balance/wallet-shape.svg"
            :money="`$ ${wallet}`"
            noHover="noHover"
            :title="$t(`home.CurrentBalance`)"
          />
        </div>
        <div class="flex justify-end mt-2">
          <customButton
            width="bubble-btn w-[174px]"
            :title="$t(`buttons.PayNow`)"
            :isLoading="isSubmitting"
            :disabled="!method_type"
            @click="submitData"
          />
        </div>
      </form>
    </div>

    <DoneModal :modelValue="modelValue">
      <div class="text-center">
        <h1 class="lg:text-xl text-base font-medium text-semiDark">
          {{ $t(`modal.donePayment`) }}
        </h1>

        <img
          src="/img/icons/payment-done.svg"
          class="w-full lg:h-[250px] object-contain mx-auto lg:my-6 my-4"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <nuxt-link :to="localePath('/dashboard')">
          <customButton width="bubble-btn w-full" :title="$t(`buttons.BackToHome`)" />
        </nuxt-link>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import balanceCard from '@/components/core/BalanceCard.vue';
import DoneModal from '@/components/core/DoneModal.vue';

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    balanceCard,
    DoneModal,
  },

  data() {
    return {
      method_type: '',
      modelValue: false,
      isSubmitting: false,
      wallet: 0,
    };
  },

  methods: {
    async getWalletData() {
      try {
        const { data } = await this.$axios.$get('/user-wallet');
        this.wallet = data.total_balance;
      } catch (error) {
        console.error('Error fetching wallet data:', error);
      }
    },

    async submitData() {
      try {
        this.isSubmitting = true;

        if (this.method_type === 'card') {
          // Pay with card - redirect to Stripe Checkout
          await this.processCardPayment();
        } else {
          // Pay with wallet
          await this.processWalletPayment();
        }
      } catch (error) {
        console.error('Error processing payment:', error);
        const errorMessage =
          error.response?.data?.message || 'Failed to process payment. Please try again.';
        if (this.$toast) {
          this.$toast.error(errorMessage);
        }
          this.isSubmitting = false;
      }
    },

    async processWalletPayment() {
      try {
        const payload = this.getDataFromLocalStorage;
        payload.payment_method = 'wallet';
        
        await this.$axios.$post('/store-task', payload);
        
        localStorage.removeItem('checkout_data');
        this.$toast.success(this.$t(`modal.donePayment`));
        this.$router.push(this.localePath('/dashboard'));
      } catch (error) {
        throw error;
      } finally {
        this.isSubmitting = false;
      }
    },

    async processCardPayment() {
      try {
        const payload = this.getDataFromLocalStorage;
        payload.payment_method = 'card';
        
        // Get user email from store
        const user = this.$store.getters['auth/getUser'];
        const email = user?.email || '';
        
        // Build return URLs with type parameter
        const baseUrl = window.location.origin;
        const successUrl = `${baseUrl}${this.localePath('/dashboard/checkout/success')}?type=task_creation`;
        const failedUrl = `${baseUrl}${this.localePath('/dashboard/checkout/failed')}?type=task_creation`;
        
        // Call store-task API with card payment method
        const response = await this.$axios.$post('/store-task', {
          ...payload,
          email: email,
          return_url: successUrl,
          cancel_url: failedUrl,
        });

        // Check if response has checkout_url
        if (response && response.checkout_url) {
          // Clear localStorage before redirecting
          localStorage.removeItem('checkout_data');
          // Redirect to Stripe Checkout
          window.location.href = response.checkout_url;
        } else if (response && response.data && response.data.checkout_url) {
          localStorage.removeItem('checkout_data');
          window.location.href = response.data.checkout_url;
        } else {
          throw new Error('Invalid response from server - no checkout URL');
        }
      } catch (error) {
        throw error;
      }
    },
  },

  mounted() {
    this.getWalletData();
    
    // Check if checkout_data exists, if not redirect back
    const checkoutData = localStorage.getItem('checkout_data');
    if (!checkoutData) {
      this.$router.push(this.localePath('/dashboard/my-requests/actions'));
    }
  },

  computed: {
    getDataFromLocalStorage() {
      const data = localStorage.getItem('checkout_data');
      if (!data) return {};
      return JSON.parse(data);
    },
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
  },

  head() {
    return { title: this.$t(`pages.checkout`) };
  },
};
</script>

<style lang="scss"></style>
