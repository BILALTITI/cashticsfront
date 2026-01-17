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
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[8px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.SpaceremitWallet`) }}
      </nuxt-link>

      <nuxt-link
        :to="localePath('/dashboard/wallet/withdraw-balance/binance')"
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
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
        class="w-full lg:h-[50px] h-[30px] p-1 bg-primary text-light rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`wallet.WesternUnion`) }}
      </nuxt-link>
    </div>

    <form @submit.prevent="submitData" class="flex flex-col gap-4">
      <div
        class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
      >
        <h1 class="lg:text-xl text-bae font-normal text-semiDark lg:mb-6 mb-4">
          {{ $t(`wallet.BinanceWalletDetails`) }}
        </h1>

        <div class="flex flex-col gap-4">
          <inputField
            :placeholder="$t(`placeholder.WriteYourFullName`)"
            :labelName="$t(`inputs.name`)"
            type="text"
            v-model="name"
            errorMessage=""
          />

          <inputField
            :placeholder="$t(`placeholder.EnterYourIDNumber`)"
            :labelName="$t(`inputs.IDNumber`)"
            type="number"
            errorMessage=""
            v-model="id_number"
          />

          <formSelect
            id="Country"
            :label="$t(`inputs.Country`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            v-model="country_id"
            errorMessage=""
          />

          <inputField
            class="py-2 border-t border-[#E7EDED]"
            :placeholder="min_limit"
            :labelName="$t(`inputs.WithdrawAmount`)"
            v-model="amount"
            type="number"
            errorMessage=""
            icon="dollar"
          />

          <div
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

  components: {
    DoneModal,
  },

  data() {
    return {
      modelValue: false,
      isSubmitting: false,
      min_limit: 0,
      countries: [],
      country_id: null,
      id_number: '',
      name: '',
      amount: null,
      commission_fixed: null,
      commission_percent: "0.00",
      commission_type: "percentage",
    };
  },
  mounted() {
    this.getWithdrawMethods();
    this.getCountries();
  },
  methods: {
    async getCountries() {
      try {
        const res = await this.$axios.$get("/countries");
        if (res.status && res.data) {
          this.countries = res.data.map((country) => ({
            id: country.id,
            name: `${country.emoji} ${country.name}`,
          }));
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    },
    async getWithdrawMethods() {
      try {
        const res = await this.$axios.$get("/withdraw-methods");
        if (res.status && res.data) {
          const westernUnion = res.data.find((item) =>
            item?.name && item.name.toLowerCase().includes("western union")
          );

          if (westernUnion) {
            this.min_limit = westernUnion.min_limit || 0;
            this.commission_fixed = westernUnion.commission_fixed;
            this.commission_percent = westernUnion.commission_percent || "0.00";
            this.commission_type = westernUnion.commission_type || "percentage";
          }
        }
      } catch (error) {
        console.error("Error fetching withdraw methods:", error);
      }
    },
    async submitData() {
      try {
        this.isSubmitting = true;

        // تجهيز البيانات
        const payload = {
          pay_method: "Western Union",
          country_id: this.country_id?.id,
          id_number: this.id_number,
          name: this.name,
          amount: this.amount,
        };

        // استدعاء الـ API
        const response = await this.$axios.$post("/store/withdraw", payload);

        if (response.status) {
          this.modelValue = true; // فتح المودال عند النجاح
          setTimeout(() => {
            this.modelValue = false;
            this.$router.push(this.localePath("/dashboard"));
          }, 2000);
        } else {
          console.error("فشل العملية:", response.message);
        }
      } catch (error) {
        console.error("حدث خطأ أثناء السحب:", error);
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
