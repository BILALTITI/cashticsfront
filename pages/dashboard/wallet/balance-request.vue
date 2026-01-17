<template>
  <div class="lg:w-full w-full mx-auto">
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
        image="/img/icons/up-arrow.svg"
        :title="$t(`pages.WithdrawBalanceRequests`)"
        class="mb-0"
      />
    </div>

    <div class="data-contain w-full flex flex-col gap-4">
      <div v-if="isLoading">
        <CustomLoader />
      </div>

      <div v-else-if="balanceRequests.length === 0">
        <NoData />
      </div>

      <div v-else>
        <div
          v-for="(balanceRequest, i) in balanceRequests"
          :key="i"
          class="w-full p-4 mb-4 bg-[#F8FAFA] rounded-xl border border-[#E7EDED]"
        >
          <!-- Header: Type, Status, Date -->
          <div class="flex items-center justify-between mb-4 pb-3 border-b border-[#E7EDED]">
            <div class="flex items-center gap-3">
            <div
                class="icon w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#FBEAE4]"
            >
              <img
                src="/img/icons/up-arrow.svg"
                class="w-1/2 h-1/2 object-contain block"
                loading="lazy"
                style="filter: var(--danger-filter)"
                :alt="$t(`app.title`)"
              />
            </div>
              <div>
                <p class="lg:text-lg text-base font-bold text-semiDark mb-1">
                {{ balanceRequest.type }}
              </p>
                <span class="text-gray text-sm font-normal">
                {{ balanceRequest.created_at }}
              </span>
            </div>
          </div>

            <div
              class="py-1 px-6 rounded-full text-xl font-bold"
              :class="getStatusClass(balanceRequest.status)"
            >
                {{ balanceRequest.status }}
            </div>
          </div>

          <!-- Amount Details -->
          <div class="grid lg:grid-cols-3 grid-cols-2 gap-4 mb-4">
            <div>
              <span class="text-gray text-sm block mb-1">{{ $t('wallet.Amount') }}</span>
              <span class="text-primary text-lg font-bold">$ {{ balanceRequest.amount }}</span>
            </div>
            <div>
              <span class="text-gray text-sm block mb-1">{{ $t('wallet.Commission') }}</span>
              <span class="text-dark text-lg font-medium">$ {{ balanceRequest.commission }}</span>
            </div>
            <div>
              <span class="text-gray text-sm block mb-1">{{ $t('wallet.TotalDeduct') }}</span>
              <span class="text-[#E22900] text-lg font-bold">$ {{ balanceRequest.total_deduct }}</span>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="bg-white p-3 rounded-lg">
            <p class="text-gray text-sm mb-2">{{ $t('wallet.PaymentMethod') }}</p>
            <p class="text-dark font-medium mb-2">{{ balanceRequest.pay_method }}</p>
            
            <div v-if="balanceRequest.payment_details" class="grid lg:grid-cols-3 grid-cols-1 gap-2 text-sm">
              <div v-if="balanceRequest.payment_details.network_address">
                <span class="text-gray">{{ $t('wallet.Network') }}: </span>
                <span class="text-dark font-medium">{{ balanceRequest.payment_details.network_address }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.currency_type">
                <span class="text-gray">{{ $t('wallet.Currency') }}: </span>
                <span class="text-dark font-medium">{{ balanceRequest.payment_details.currency_type }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.wallet_address">
                <span class="text-gray">{{ $t('wallet.WalletAddress') }}: </span>
                <span class="text-dark font-medium break-all">{{ balanceRequest.payment_details.wallet_address }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.spaceremit_email">
                <span class="text-gray">{{ $t('wallet.Email') }}: </span>
                <span class="text-dark font-medium break-all">{{ balanceRequest.payment_details.spaceremit_email }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.paypal_email">
                <span class="text-gray">{{ $t('wallet.Email') }}: </span>
                <span class="text-dark font-medium break-all">{{ balanceRequest.payment_details.paypal_email }}</span>
              </div>
              <!-- Western Union -->
              <div v-if="balanceRequest.payment_details.name">
                <span class="text-gray">{{ $t('wallet.Name') }}: </span>
                <span class="text-dark font-medium">{{ balanceRequest.payment_details.name }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.id_number">
                <span class="text-gray">{{ $t('wallet.IDNumber') }}: </span>
                <span class="text-dark font-medium">{{ balanceRequest.payment_details.id_number }}</span>
              </div>
              <div v-if="balanceRequest.payment_details.country">
                <span class="text-gray">{{ $t('wallet.Country') }}: </span>
                <span class="text-dark font-medium">{{ balanceRequest.payment_details.country.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end items-center mt-4">
          <PaginationComponent
            v-if="meta.total > 0 && meta.last_page > 1"
            :current-page="meta.current_page"
            :last-page="meta.last_page"
            @page-changed="getBalanceRequests"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NoData from "@/components/core/NoData.vue";
import PaginationComponent from "@/components/core/PaginationComponent.vue";
export default {
  components: { NoData, PaginationComponent },
  layout: `topNav`,
  scrollToTop: true,

  data() {
    return {
      balanceRequests: [],
      isLoading: false,
      meta: {
        current_page: 1,
        last_page: 1,
      },
    };
  },

  mounted() {
    this.getBalanceRequests();
  },

  methods: {
    async getBalanceRequests(page = 1) {
      try {
        this.isLoading = true;
        const res = await this.$axios.$get(`/withdraw-requests?page=${page}`);
        if (res.status && res.data) {
          this.balanceRequests = res.data;
          this.meta = res.meta;
        }
      } catch (error) {
        console.error("Error fetching wallet data:", error);
      } finally {
        this.isLoading = false;
      }
    },

    getStatusClass(status) {
      const statusLower = status?.toLowerCase();
      const classes = {
        pending: 'bg-[#FEF3CD] text-[#856404]',
        approved: 'bg-[#D4EDDA] text-[#155724]',
        completed: 'bg-[#D4EDDA] text-[#155724]',
        rejected: 'bg-[#F8D7DA] text-[#721C24]',
        canceled: 'bg-[#F8D7DA] text-[#721C24]',
      };
      return classes[statusLower] || 'bg-[#E7EDED] text-semiDark';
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
    return { title: this.$t(`pages.WithdrawBalanceRequests`) };
  },
};
</script>
