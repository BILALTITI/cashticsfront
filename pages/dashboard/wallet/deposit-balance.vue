<template>
  <div class="lg:w-3/4 w-full mx-auto">
    <div class="flex items-center content-center gap-4 lg:mb-8 mb-5">
      <button @click="goBack()" class="w-[40px] h-[40px] flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>
    </div>

    <div class="border-b border-[#E7EDED] lg:mb-8 mb-4">
      <CustomHeading
        image="/img/icons/bottom-arrow.svg"
        :title="$t(`pages.BalanceDeposit`)"
        class="mb-0"
      />
    </div>

    <form class="flex flex-col gap-4" @submit.prevent="submitData">
      <div
        class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
      >
        <div class="flex flex-col gap-4">
            <inputField
              v-model="depositAmount"
              class="py-2 border-t border-[#E7EDED]"
              :placeholder="`10.0`"
              :labelName="$t(`inputs.DepositAmount`)"
              type="number"
              :errorMessage="amountError"
              icon="dollar"
            />

            <div class="flex items-center content-center justify-between flex-wrap">
              <div
                class="badge w-fit lg:p-[10px] p-[8px] bg-[#FBEAE4] text-[#E22900] text-sm font-normal rounded-xl"
              >
                {{ $t(`inputs.MinimumDepositIs`) }} 10.0$
              </div>

              <div class="flex items-center content-center gap-3">
                <img
                  src="/img/icons/visa.svg"
                  class="w-[48px] h-[30px] object-contain"
                  loading="lazy"
                  :alt="$t(`app.title`)"
                />

                <img
                  src="/img/icons/mastercard.svg"
                  class="w-[48px] h-[30px] object-contain"
                  loading="lazy"
                  :alt="$t(`app.title`)"
                />
              </div>
            </div>

            <div class="flex justify-end mt-2">
              <customButton
                width="bubble-btn w-[174px]"
                :title="$t(`buttons.DepositNow`)"
                :isLoading="isSubmitting"
                :disabled="isSubmitting"
                @click.prevent="submitData"
              />
            </div>
        </div>
      </div>
    </form>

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
import DoneModal from '@/components/core/DoneModal.vue';
export default {
  layout: `topNav`,
  scrollToTop: true,

  components: {
    DoneModal,
  },

  data() {
    return {
      modelValue: false,
      isSubmitting: false,
      depositAmount: 10,
      amountError: '',
    };
  },

  methods: {
    async submitData() {
      // Prevent multiple submissions
      if (this.isSubmitting) {
        return;
      }

      // Validate amount
      if (!this.depositAmount || this.depositAmount < 10) {
        this.amountError = 'Minimum deposit is $10.00';
        return;
      }

      this.amountError = '';

      try {
        this.isSubmitting = true;
        
        // Get user email from store
        const user = this.$store.getters['auth/getUser'];
        const email = user?.email || '';
        
        // Build return URL for after payment
        const baseUrl = window.location.origin;
        const successUrl = `${baseUrl}${this.localePath('/dashboard/checkout/success')}?type=wallet`;
        const failedUrl = `${baseUrl}${this.localePath('/dashboard/checkout/failed')}?type=wallet`;
        
        const { data } = await this.$axios.post('/wallet/charge-checkout', {
          amount: this.depositAmount,
          currency: 'usd',
          email: email,
          return_url: successUrl,
          cancel_url: failedUrl,
        });

        // Check if response has the expected structure
        if (data && data.data && data.data.checkout_url) {
          // Open Stripe checkout in a new tab
          window.open(data.data.checkout_url, '_blank');
        } else {
          throw new Error('Invalid response from server');
        }
      } catch (error) {
        console.error('Error creating checkout session:', error);
        const errorMessage =
          error.response?.data?.message || 'Failed to initialize payment. Please try again.';
        this.amountError = errorMessage;

        if (this.$toast) {
          this.$toast.error(errorMessage);
        }
      } finally {
        this.isSubmitting = false;
      }
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath('/'));
      }
    },
  },

  computed: {
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
  },

  head() {
    return { title: this.$t(`pages.BalanceDeposit`) };
  },
};
</script>