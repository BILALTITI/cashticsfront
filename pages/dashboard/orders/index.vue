<template>
  <div v-if="$store.getters['auth/getUser']?.type === 'celebrity'">
    <div class="border-b border-[#E7EDED] lg:mb-8 mb-6">
      <CustomHeading
        image="/img/side-nav/my-orders.svg"
        :title="$t(`sideNav.myOrders`)"
        class="mb-0"
      />
    </div>
    <!-- if user not celebrities -->

    <div class="w-full">
      <div
        class="nav-tab flex items-center gap-2 flex-nowrap overflow-x-scroll justify-end"
      >
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          @click="handleTabChange(index)"
          class="w-fit px-3 py-2 border flex items-center content-center justify-center rounded-[60px] gap-2 relative z-10 overflow-hidden"
          :class="
            activeTab === index
              ? 'border-primary bg-primary bubble-btn'
              : 'border-[#B5B9B9]'
          "
        >
          <span
            class="text-base font-normal"
            :class="activeTab === index ? 'text-light' : 'text-[#B5B9B9]'"
          >
            {{ tab.label }}
          </span>
        </button>
      </div>

      <div v-if="isLoading">
        <CustomLoader />
      </div>

      <div v-else-if="orders.length > 0">
        <TableComponent
          :headers="headers"
          :data="formattedData"
          :currentPage="currentPage"
          :totalPages="totalPages"
          @page-change="fetchOrders"
          :showActions="true"
          :navigateToDetails="shouldNavigate ? navigateToDetails : null"
          :locale="$i18n.locale"
        >
          <template v-slot="{ row }">
            <div class="flex items-center gap-1">
              <!-- View/Action Button based on status -->
              <nuxt-link
                v-if="row.status === 'pending'"
                :to="
                  localePath({
                    path: `/dashboard/orders/order-details/${row.id}`,
                    query: { status: 'pending' },
                  })
                "
                class="w-[30px] h-[30px] flex items-center justify-center"
              >
                <img
                  src="/img/icons/check-btn.svg"
                  class="w-[30px] h-[30px] object-contain"
                  loading="lazy"
                />
              </nuxt-link>

              <nuxt-link
                v-else-if="row.status === 'processing'"
                :to="
                  localePath({
                    path: `/dashboard/orders/order-details/${row.id}`,
                    query: { status: 'processing' },
                  })
                "
                class="w-[30px] h-[30px] flex items-center justify-center"
              >
                <img
                  src="/img/icons/submit-btn.svg"
                  class="w-full h-full object-contain"
                  loading="lazy"
                />
              </nuxt-link>

              <nuxt-link
                v-else-if="row.status === 'completed'"
                :to="
                  localePath({
                    path: `/dashboard/orders/order-details/${row.id}`,
                    query: { status: 'completed' },
                  })
                "
                class="w-[30px] h-[30px] flex items-center justify-center"
              >
                <img
                  src="/img/icons/show.svg"
                  class="w-[30px] h-[30px] object-contain"
                  loading="lazy"
                />
              </nuxt-link>

              <!-- Start/Pause Toggle Button -->
              <button
                v-if="row.status === 'processing'"
                @click.stop="togglePauseResume(row)"
                class="w-[30px] h-[30px] hidden items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                :disabled="getOrderState(row.id, 'isToggling')"
                :title="getOrderState(row.id, 'is_paused') ? $t('orders.Resume') : $t('orders.Pause')"
              >
                <!-- Pause Icon (shown when running) -->
                <svg
                  v-if="!getOrderState(row.id, 'is_paused')"
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e0b"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="6" y="4" width="4" height="16"></rect>
                  <rect x="14" y="4" width="4" height="16"></rect>
                </svg>
                <!-- Play Icon (shown when paused) -->
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="#22c55e"
                  stroke="#22c55e"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </button>

              <!-- Delete Button -->
              <!-- <button
                v-if="row.status !== 'completed' && row.status !== 'canceled'"
                @click.stop="requestDelete(row)"
                class="w-[30px] h-[30px] flex items-center justify-center bg-primary rounded-full hover:bg-red-50 transition-colors"
                :disabled="getOrderState(row.id, 'isDeleting')"
                :title="$t('buttons.Delete')"
              >
                <img
                  src="/img/icons/cancel.svg"
                  style="filter: var(--light-filter)"
                  class="w-5 h-5 object-contain"
                  loading="lazy"
                />
              </button> -->
            </div>
          </template>
        </TableComponent>
      </div>

      <div v-else>
        <NoData />
      </div>
    </div>
  </div>

  <NotCelebrities v-else />
</template>

<script>
import TableComponent from "@/components/core/TableComponent.vue";
import NotCelebrities from "@/components/core/NotCelebrities.vue";
import NoData from "@/components/core/NoData.vue";
export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    NotCelebrities,
    TableComponent,
    NoData,
  },

  data() {
    return {
      notCelebrities: false,
      activeTab: 0,
      currentPage: 1,
      isLoading: true,
      shouldNavigate: true,
      totalPages: 1,
      tabs: [
        { label: this.$t("orders.AllOrders"), status: "" },
        { label: this.$t("orders.Pending"), status: "pending" },
        { label: this.$t("orders.InProgress"), status: "In Progress" },
        { label: this.$t("orders.Completed"), status: "completed" },
        { label: this.$t("orders.Canceled"), status: "canceled" },
      ],
      orders: [], // هنا هيتخزن الداتا اللي جاية من الـ API
    };
  },

  methods: {
    normalizeStatus(status) {
      if (!status) return "";

      const formatted = status.toString().trim().toLowerCase();

      const map = {
        pending: "pending",
        "قيد الانتظار": "pending",
        "قيد الإنتظار": "pending",

        processing: "processing",
        "جاري التنفيذ": "processing",
        "in progress": "processing",

        completed: "completed",
        مكتمل: "completed",
        منتهي: "completed",

        canceled: "canceled",
        cancelled: "canceled",
        ملغي: "canceled",
      };

      return map[formatted] || formatted;
    },
    async fetchOrders(page = 1) {
      try {
        this.isLoading = true;
        this.currentPage = page;
        const statusFilter = this.tabs[this.activeTab].status;
        const response = await this.$axios.get(`/my-orders`, {
          params: {
            page: this.currentPage,
            order_status: statusFilter || undefined,
          },
        });

        this.orders = response.data.data;
        this.totalPages = response.data.meta?.last_page || 1;
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        this.isLoading = false;
      }
    },

    handleTabChange(index) {
      this.activeTab = index;
      this.fetchOrders(1);
    },

    // Get order state (isPaused, isToggling, isDeleting) from orders array
    getOrderState(orderId, property) {
      const order = this.orders.find((o) => o.id === orderId);
      return order ? order[property] || false : false;
    },

    // Toggle Pause/Resume for order
    async togglePauseResume(row) {
      const order = this.orders.find((o) => o.id === row.id);
      if (!order) return;

      // Set loading state
      this.$set(order, "isToggling", true);

      try {
        if (order.is_paused) {
          // Resume the order
          await this.$axios.$post(`/accept/special-order/${row.id}/resume`);
          this.$set(order, "is_paused", false);
          this.$toast.success(
            this.$i18n.locale === "ar" ? "تم استئناف الطلب" : "Order resumed"
          );
        } else {
          // Pause/Stop the order
          await this.$axios.$post(`/special-order/${row.id}/stop`);
          this.$set(order, "is_paused", true);
          this.$toast.success(
            this.$i18n.locale === "ar" ? "تم إيقاف الطلب" : "Order paused"
          );
        }
      } catch (error) {
        console.error("Error toggling pause/resume:", error);
        this.$toast.error(
          this.$i18n.locale === "ar"
            ? "حدث خطأ أثناء تحديث الطلب"
            : "Error updating order"
        );
      } finally {
        this.$set(order, "isToggling", false);
      }
    },

    // Request delete for order
    async requestDelete(row) {
      const confirmed = confirm(
        this.$i18n.locale === "ar"
          ? "هل أنت متأكد من طلب حذف هذا الطلب؟"
          : "Are you sure you want to request deletion of this order?"
      );

      if (!confirmed) return;

      const order = this.orders.find((o) => o.id === row.id);
      if (!order) return;

      this.$set(order, "isDeleting", true);

      try {
        await this.$axios.$post(`/special-order/${row.id}/request-delete`);
        this.$toast.success(
          this.$i18n.locale === "ar"
            ? "تم إرسال طلب الحذف بنجاح"
            : "Delete request sent successfully"
        );
        // Refresh orders list (stay on current page)
        await this.fetchOrders(this.currentPage);
      } catch (error) {
        console.error("Error requesting delete:", error);
        this.$toast.error(
          this.$i18n.locale === "ar"
            ? "حدث خطأ أثناء طلب الحذف"
            : "Error requesting deletion"
        );
      } finally {
        if (order) {
          this.$set(order, "isDeleting", false);
        }
      }
    },
  },

  computed: {
    headers() {
      return [
        `#`,
        this.$t(`tables.ClientName`),
        this.$t(`tables.DateTime`),
        this.$t(`tables.Service`),
        this.$t(`tables.Status`),
        this.$t(`tables.Earning`),
      ];
    },

    formattedData() {
      return this.orders.map((order, index) => ({
        id: order.id,
        "#": index + 1,
        clientName: order.client_name,
        date: order.created_at,
        service: order.service?.service_name?.service_name || "",
        status: this.normalizeStatus(order.status),
        earning: `$ ${order.price_after_commission || 0}`,
      }));
    },
  },

  mounted() {
    this.fetchOrders(1);
  },
};
</script>

<style lang="scss">
.tab-content {
  opacity: 0;
  transition: opacity 0.5s ease-in-out;

  &.active {
    opacity: 1;
  }
}

.nav-tab {
  padding-bottom: 10px;
  border: 0px !important;

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
    border: 0px !important;
  }

  &::-webkit-scrollbar-thumb:hover,
  &::-webkit-scrollbar-thumb {
    border: 0px !important;
    background: rgba($color: #000000, $alpha: 0.5);
  }

  button {
    &.bubble-btn {
      &::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        background: url("/img/side-nav/background.svg") center / cover no-repeat;
        top: 0;
        left: 0;
        z-index: -1;
        transition: transform 0.4s linear, opacity 0.2s linear;
      }

      &:hover {
        &::after {
          transform: scale(4);
          opacity: 0;
        }
      }
    }

    @media (max-width: 992px) {
      min-width: 120px !important;
    }
  }
}
</style>
