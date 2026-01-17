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
        :title="$t(`pages.WithdrawBalance`)"
        class="mb-0"
      />
    </div>

    <div
      class="grid grid-cols-4 p-1 gap-2 rounded-full border border-[#E7EDED] lg:mb-8 mb-4"
    >
      <nuxt-link
        :to="localePath('/dashboard/wallet/withdraw-balance')"
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.SpaceremitWallet`) }}
      </nuxt-link>

      <nuxt-link
        :to="localePath('/dashboard/wallet/withdraw-balance/binance')"
        class="w-full lg:h-[50px] h-[30px] p-1 bg-primary text-light rounded-full lg:text-base text-[8px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.Binance`) }}
      </nuxt-link>

      <nuxt-link
        :to="localePath('/dashboard/wallet/withdraw-balance/paypal')"
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.Paypal`) }}
      </nuxt-link>

      <nuxt-link
        :to="localePath('/dashboard/wallet/withdraw-balance/westernUnion')"
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.WesternUnion`) }}
      </nuxt-link>
    </div>

    <form  @click.prevent="submitData"  class="flex flex-col gap-4">
      <div
        class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
      >
        <h1 class="lg:text-xl text-bae font-normal text-semiDark lg:mb-6 mb-4">
          {{ $t(`wallet.BinanceWalletDetails`) }}
        </h1>

        <div class="flex flex-col gap-4">
          <div class="grid lg:grid-cols-2 grid-cols-1 gap-4">
            <formSelect
              v-model="selectedNetwork"
              id="NetworkAddress"
              :label="$t(`inputs.NetworkAddress`)"
              :placeholder="$t(`placeholder.select`)"
              :options="NetworkAddress"
              errorMessage=""
            />

            <formSelect
              v-model="selectedCurrency"
              id="CurrencyType"
              :label="$t(`inputs.CurrencyType`)"
              :placeholder="$t(`placeholder.select`)"
              :options="CurrencyType"
              errorMessage=""
            />
          </div>

          <inputField
            v-model="walletAddress"
            :placeholder="$t(`placeholder.BinanceWalletAddress`)"
            :labelName="$t(`inputs.WalletAddress`)"
            type="text"
            errorMessage=""
          />

          <inputField
            v-model="amount"
            class="py-2 border-t border-[#E7EDED]"
            :placeholder="min_limit"
            :min="min_limit"
            :labelName="$t(`inputs.WithdrawAmount`)"
            type="number"
            errorMessage=""
            icon="dollar"
          />

          <div
            v-if="min_limit > 0"
            class="flex items-center content-center justify-between flex-wrap"
          >
            <div
              class="badge w-fit lg:p-[10px] p-[8px] bg-[#FBEAE4] text-[#E22900] text-sm font-normal rounded-xl"
            >
              {{ $t(`inputs.paypalMessage`) }} ${{ min_limit }}
            </div>
          </div>

          <!-- Commission Summary -->
          <div v-if="amount" class="pt-4 border-t border-[#E7EDED] flex flex-col gap-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray">{{ $t(`wallet.Amount`) }}</span>
              <span class="text-semiDark font-medium">${{ parseFloat(amount).toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray">{{ $t(`wallet.Commission`) }} 
                <span v-if="commission_type === 'percentage'">({{ commission_percent }}%)</span>
              </span>
              <span class="text-[#E22900] font-medium">${{ calculatedCommission.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-base font-bold border-t border-[#E7EDED] pt-2">
              <span class="text-semiDark">{{ $t(`wallet.TotalDeduct`) }}</span>
              <span class="text-primary">${{ totalDeduct.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end mt-2">
        <customButton
          width="bubble-btn w-[174px]"
          :title="$t(`buttons.WithdrawNow`)"
          :isLoading="isSubmitting"
          type="submit"
        />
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
          <customButton
            width="bubble-btn w-full"
            :title="$t(`buttons.BackToHome`)"
          />
        </nuxt-link>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import DoneModal from "@/components/core/DoneModal.vue";

export default {
  layout: `topNav`,
  scrollToTop: true,

  components: { DoneModal },

  data() {
    return {
      modelValue: false,
      isSubmitting: false,
      NetworkAddress: [],
      CurrencyType: [],
      selectedNetwork: null,
      selectedCurrency: null,
      walletAddress: "",
      amount: null,
      min_limit: 0,
      commission_fixed: null,
      commission_percent: "0.00",
      commission_type: "percentage",
    };
  },

  mounted() {
    this.getWithdrawMethods();
  },

  methods: {
    async getWithdrawMethods() {
      try {
        const res = await this.$axios.$get("/withdraw-methods");
        if (res.status && res.data) {
          const binance = res.data.find((item) =>
            item?.name && item.name.toLowerCase().includes("binance usdt")
          );

          if (binance) {
            this.NetworkAddress = (binance.network_address || [])
              .map((n) => ({ id: n?.value, name: n?.value }))
              .filter((n) => n.id && n.name);
            this.CurrencyType = (binance.currency_type || [])
              .map((c) => ({ id: c?.value, name: c?.value }))
              .filter((c) => c.id && c.name);

            this.min_limit = binance.min_limit || 0;
            this.commission_fixed = binance.commission_fixed;
            this.commission_percent = binance.commission_percent || "0.00";
            this.commission_type = binance.commission_type || "percentage";
          }
        }
      } catch (error) {
        console.error("Error fetching withdraw methods:", error);
      }
    },

    async submitData() {
      if (
        !this.selectedNetwork ||
        !this.selectedCurrency ||
        !this.walletAddress ||
        !this.amount
      ) {
        return;
      }

      this.isSubmitting = true;

      try {
        const payload = {
          pay_method: "Binance USDT",
          network_address: this.selectedNetwork?.id || this.selectedNetwork,
          currency_type: this.selectedCurrency?.id || this.selectedCurrency,
          wallet_address: this.walletAddress,
          amount: this.amount,
        };

        const response = await this.$axios.$post("/store/withdraw", payload);

        if (response.status) {
          this.modelValue = true;
          setTimeout(() => {
            this.modelValue = false;
            this.$router.push(this.localePath("/dashboard"));
          }, 2000);
        } else {
          console.error("Error:", response.message);
        }
      } catch (error) {
        console.error("Request failed:", error);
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
    calculatedCommission() {
      const amount = parseFloat(this.amount) || 0;
      if (this.commission_type === "fixed") {
        return parseFloat(this.commission_fixed) || 0;
      } else {
        return (amount * parseFloat(this.commission_percent)) / 100;
      }
    },
    totalDeduct() {
      const amount = parseFloat(this.amount) || 0;
      return amount + this.calculatedCommission;
    },
  },

  head() {
    return { title: this.$t(`pages.WithdrawBalance`) };
  },
};
</script>
