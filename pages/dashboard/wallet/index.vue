<template>
  <div>
    <div class="border-b border-[#E7EDED]">
      <CustomHeading
        image="/img/side-nav/dark-wallet.svg"
        :title="$t(`sideNav.Wallet`)"
        class="mb-0"
      />
    </div>

    <div
      class="grid lg:grid-cols-2 grid-cols-1 lg:gap-6 gap-4 lg:py-6 py-5 border-b border-[#E7EDED] lg:mb-10 mb-5"
    >
      <balanceCard
        class="lg:col-start-1 lg:col-end-3"
        img="/img/balance/wallet.svg"
        :money="`$ ${wallet.total_balance}`"
        :title="$t(`home.TotalBalance`)"
      >
        <template #button>
          <button
            type="button"
            @click="handleAddBalance()"
            class="lg:w-[48px] w-[35px] lg:h-[48px] h-[35px] bg-[#E4EDEA] rounded-full flex items-center content-center justify-center"
          >
            <img
              src="/img/icons/add.svg"
              class="w-1/2 h-1/2 object-contain block"
              loading="lazy"
              :alt="$t(`app.title`)"
              style="filter: var(--primary-filter)"
            />
          </button>
        </template>
      </balanceCard>

      <balanceCard
        img="/img/balance/bending-balance.svg"
        :money="`$ ${wallet.pending_balance}`"
        :title="$t(`home.PendingBalance`)"
      />

      <balanceCard
        img="/img/balance/profit.svg"
        :money="`$ ${wallet.withdrawable_profit}`"
        :title="$t(`home.WithdrawableProfits`)"
      >
        <template #button>
          <nuxt-link :to="localePath({ path: '/dashboard/wallet/withdraw-balance' })">
            <customButton
              width="lg:w-[150px] w-[100px] opacity-bk small-img"
              img="/img/icons/down-arrow.svg"
              :title="$t(`buttons.Withdraw`)"
            />
          </nuxt-link>
        </template>
      </balanceCard>
    </div>

    <div
      class="border-b border-[#E7EDED] pb-5 mb-5 flex justify-between lg:gap-5 gap-2 items-center content-center"
    >
      <CustomHeading
        image="/img/icons/transictions.svg"
        :title="$t(`sideNav.LastTransactions`)"
        class="mb-0"
        style="margin-bottom: 0px !important"
      />

      <nuxt-link :to="localePath({ path: `/dashboard/wallet/balance-request` })">
        <customButton
          width="lg:w-[226px] w-[140px] opacity-bk"
          :title="$t(`buttons.WithdrawalRequests`)"
        />
      </nuxt-link>
    </div>

    <div v-if="isLoading">
      <CustomLoader />
    </div>

    <div v-else-if="!tableData.length">
      <NoData />
    </div>

    <TableComponent
      v-else
      :headers="headers"
      :data="tableData"
      :currentPage="currentPage"
      :totalPages="totalPages"
      @page-change="fetchData"
      :locale="$i18n.locale"
    />
  </div>
</template>

<script>
import balanceCard from '@/components/core/BalanceCard.vue';
import CustomLoader from '@/components/core/CustomLoader.vue';
import NoData from '@/components/core/NoData.vue';
import TableComponent from '@/components/core/TableComponent.vue';

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    balanceCard,
    TableComponent,
    NoData,
    CustomLoader,
  },

  data() {
    return {
      wallet: {
        total_balance: 0,
        pending_balance: 0,
        withdrawable_profit: 0,
      },
      tableData: [], // هتبقى فاضية مبدئياً
      currentPage: 1,
      totalPages: 1,
      isLoading: false,
    };
  },

  mounted() {
    this.getWalletData();
    this.fetchData(this.currentPage);
  },

  methods: {
    handleAddBalance() {
      // Navigate to deposit balance page
      this.$router.push(this.localePath('/dashboard/wallet/deposit-balance'));
    },
    async getWalletData() {
      try {
        const res = await this.$axios.$get('/user-wallet');
        if (res.status && res.data) {
          this.wallet = res.data;
        }
      } catch (error) {
        console.error('Error fetching wallet data:', error);
      }
    },
    async fetchData(page = 1) {
      this.isLoading = true;
      try {
        const response = await this.$axios.$get(`/wallet?page=${page}`);
        if (response.status && response.data) {
          this.tableData = response.data.map((item, index) => {
            const status = item.task?.status
              ? item.task.status.charAt(0).toUpperCase() + item.task.status.slice(1).toLowerCase()
              : '-';

            const earning = item.task?.earning
              ? item.task.earning.charAt(0).toUpperCase() + item.task.earning.slice(1).toLowerCase()
              : '-';

            return {
              id: item.id,
              '#': index + 1, // حساب صحيح للترقيم
              amount: item.amount || 0,
              type: item.type,
              taskName: item.task_name,
              dateTime: item.created_at,
              status: item.status,
              paymentMethod: item.pay_method,
              earning: item.earning || 0,
            };
          });

          this.totalPages = response.meta?.last_page || 1;
          this.currentPage = response.meta?.current_page || 1;
        } else {
          this.tableData = [];
        }
      } catch (error) {
        console.error('Error fetching transactions:', error);
        this.tableData = [];
      } finally {
        this.isLoading = false;
      }
    },
  },

  computed: {
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },

    headers() {
      return [
        '#',
        this.$t(`tables.Amount`),
        this.$t(`tables.Type`),
        this.$t(`tables.TaskName`),
        this.$t(`tables.DateTime`),
        this.$t(`tables.Status`),
        this.$t(`tables.PaymentMethod`),
        this.$t(`tables.Earning`),
      ];
    },
  },

  head() {
    return { title: this.$t(`sideNav.Wallet`) };
  },
};
</script>
