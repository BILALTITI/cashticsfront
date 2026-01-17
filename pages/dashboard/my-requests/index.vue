<template>
  <div>
    <div
      class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2"
    >
      <CustomHeading
        image="/img/side-nav/my-requests.svg"
        :title="$t(`sideNav.myRequests`)"
        class="mb-0"
        style="margin-bottom: 0px"
      />

      <nuxt-link
        class="lg:w-[230px] w-[160px]"
        :to="
          localePath({
            path: `/dashboard/my-requests/actions`,
          })
        "
      >
        <customButton
          width="w-full"
          img="/img/icons/add.svg"
          :title="$t(`buttons.RequestAService`)"
        />
      </nuxt-link>
    </div>

    <!-- Filter Tabs -->
    <div class="w-full mb-6">
      <div
        class="nav-tab flex items-center gap-2 flex-nowrap overflow-x-scroll justify-end"
      >
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          @click="handleTabChange(index)"
          class="w-fit px-4 py-2 border flex items-center content-center justify-center rounded-[60px] gap-2 relative z-10 overflow-hidden"
          :class="
            activeTab === index
              ? 'border-primary bg-primary bubble-btn'
              : 'border-[#B5B9B9]'
          "
        >
          <span
            class="text-base font-normal whitespace-nowrap"
            :class="activeTab === index ? 'text-light' : 'text-[#B5B9B9]'"
          >
            {{ tab.label }}
          </span>
        </button>
      </div>
    </div>

    <div v-if="isLoading" class="flex justify-center py-10">
      <CustomLoader />
    </div>

    <div v-else-if="tableData.length === 0">
      <NoData />
    </div>

    <div v-else>
      <TableComponent
        :headers="headers"
        :data="tableData"
        :currentPage="currentPage"
        :totalPages="totalPages"
        @page-change="fetchData"
        :showActions="true"
        :locale="$i18n.locale"
      >
        <template v-slot="{ row }">
          <div class="flex items-center gap-2">
            <!-- Start/Pause Toggle Button -->
            <button
              v-if="row.status !== 'completed' && row.status !== 'canceled' && row.TaskType?.toLowerCase() !== 'celebrity' && row.TaskType !== 'المشهور'"
              @click.stop="togglePauseResume(row)"
              class="w-[30px] h-[30px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              :disabled="getTaskState(row.id, 'isToggling')"
              :title="
                isTaskStopped(row) ? $t('orders.Resume') : $t('orders.Pause')
              "
            >
              <!-- Pause Icon (shown when running) -->
              <svg
                v-if="!isTaskStopped(row)"
                xmlns="http://www.w3.org/2000/svg"
                class="w-full h-full object-contain"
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
              <!-- Play Icon (shown when stopped/paused) -->
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                class="w-full h-full object-contain"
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
            <button
              v-if="row.status !== 'completed' && row.status !== 'canceled'"
              @click="submitData(row)"
              class="w-[30px] h-[30px] flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
            >
              <img
                src="/img/icons/delete.svg"
                class="w-full h-full object-contain"
                loading="lazy"
              />
            </button>

            <!-- View Details Button -->
            <nuxt-link
              :to="
                localePath({
                  path: `/dashboard/my-requests/${row.id}/request-details`,
                  query: { type: row.TaskType },
                })
              "
              class="w-[30px] h-[30px] flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <img
                src="/img/icons/show.svg"
                class="w-full h-full object-contain"
                loading="lazy"
              />
            </nuxt-link>
          </div>
        </template>
      </TableComponent>
    </div>

    <DoneModal :modelValue="modelValue" width="lg:w-[630px] w-full">
      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <p class="text-semiDark lg:text-base font-bold">
          {{ $t(`modal.AreYouSureToRefuseThisOrder`) }}
        </p>

        <img
          src="/img/icons/delete-modal.svg"
          class="lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="message w-full lg:p-5 py-3 px-2 bg-[#F8FAFA] rounded-2xl">
          <span class="text-dark font-normal text-sm">
            {{ $t(`modal.deleteRequest`) }}
            {{ $t(`modal.willBeDeducted`) }}
          </span>
        </div>

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="deleteRequest()"
            width="w-full red-bk"
            :title="$t(`buttons.Delete`)"
          />

          <customButton
            @click="modelValue = !modelValue"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import DoneModal from "@/components/core/DoneModal.vue";
import TableComponent from "@/components/core/TableComponent.vue";
import NoData from "@/components/core/NoData.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,
  components: {
    TableComponent,
    DoneModal,
    NoData,
  },

  data() {
    return {
      activeTab: 0,
      currentPage: 1,
      totalPages: 1,
      modelValue: false,
      selectedRow: null,
      tableData: [],
      rawData: [], // Store raw data for state tracking
      isLoading: true,
      tabs: [
        { label: this.$t("requests.AllRequests") || "الكل", type: "" },
        { label: this.$t("requests.Special") || "خاص", type: "celebrity" },
        { label: this.$t("requests.Ordinary") || "عادي", type: "audience" },
      ],
    };
  },

  methods: {
    // Normalize status to handle Arabic and English
    normalizeStatus(status) {
      if (!status) return "";
      const formatted = status.toString().trim().toLowerCase();
      const map = {
        // English
        pending: "pending",
        processing: "processing",
        "in progress": "processing",
        completed: "completed",
        canceled: "canceled",
        cancelled: "canceled",
        stopped: "stopped",
        paused: "stopped",
        // Arabic
        "قيد الانتظار": "pending",
        "قيد الإنتظار": "pending",
        معلق: "pending",
        "جاري التنفيذ": "processing",
        "قيد المعالجة": "processing",
        مكتمل: "completed",
        منتهي: "completed",
        ملغي: "canceled",
        ملغى: "canceled",
        متوقف: "stopped",
        متوقفه: "stopped",
        متوقفة: "stopped",
        موقوف: "stopped",
      };
      return map[formatted] || formatted;
    },

    // Check if task is stopped (either by status or is_paused flag)
    isTaskStopped(row) {
      const normalizedStatus = row.status;
      const isPaused = this.getTaskState(row.id, "is_paused");
      return normalizedStatus === "stopped" || isPaused;
    },

    async fetchData(page = 1) {
      this.isLoading = true;
      this.currentPage = page;
      try {
        const typeFilter = this.tabs[this.activeTab].type;
        const params = { page };
        if (typeFilter) {
          params.type = typeFilter;
        }

        const response = await this.$axios.$get(`/my-requests`, { params });

        if (response.status) {
          // Store raw data for state tracking
          this.rawData = response.data.map((item) => ({
            ...item,
            is_paused: item.is_paused || false,
            isToggling: false,
          }));

          this.tableData = response.data.map((item, index) => {
            return {
              id: item.id,
              "#": index + 1,
              TaskName: item.task_name,
              TaskType: item.task_type,
              Date: item.created_at,
              TotalBudget: `$ ${item.total_budget || item.earning || 0}`,
              CompletedUsers: item.users_count || 0,
              status: this.normalizeStatus(item.status),
            };
          });

          this.totalPages = response.meta?.last_page || 1;
          this.currentPage = response.meta?.current_page || 1;
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        this.isLoading = false;
      }
    },

    handleTabChange(index) {
      this.activeTab = index;
      this.fetchData(1);
    },

    // Get task state (is_paused, isToggling) from rawData array
    getTaskState(taskId, property) {
      const task = this.rawData.find((t) => t.id === taskId);
      return task ? task[property] || false : false;
    },

    // Toggle Pause/Resume for task
    async togglePauseResume(row) {
      const task = this.rawData.find((t) => t.id === row.id);
      if (!task) return;

      // Check if task is stopped (by status or is_paused flag)
      const isStopped = row.status === "stopped" || task.is_paused;

      // Set loading state
      this.$set(task, "isToggling", true);

      try {
        if (isStopped) {
          // Resume the task
          await this.$axios.$post(`/task/${row.id}/resume`);
          this.$set(task, "is_paused", false);
          // Update tableData status if it was stopped
          const tableRowIndex = this.tableData.findIndex((t) => t.id === row.id);
          if (tableRowIndex !== -1) {
            this.$set(this.tableData[tableRowIndex], "status", "processing");
          }
          this.$toast.success(
            this.$i18n.locale === "ar" ? "تم استئناف المهمة" : "Task resumed"
          );
        } else {
          // Pause/Stop the task
          await this.$axios.$post(`/task/${row.id}/stop`);
          this.$set(task, "is_paused", true);
          // Update tableData status to stopped immediately
          const tableRowIndex = this.tableData.findIndex((t) => t.id === row.id);
          if (tableRowIndex !== -1) {
            this.$set(this.tableData[tableRowIndex], "status", "stopped");
          }
          this.$toast.success(
            this.$i18n.locale === "ar" ? "تم إيقاف المهمة" : "Task paused"
          );
        }
      } catch (error) {
        console.error("Error toggling pause/resume:", error);
        this.$toast.error(
          this.$i18n.locale === "ar"
            ? "حدث خطأ أثناء تحديث المهمة"
            : "Error updating task"
        );
      } finally {
        this.$set(task, "isToggling", false);
      }
    },

    async submitData(row) {
      this.selectedRow = row;
      this.modelValue = true;
    },

    async deleteRequest() {
      if (!this.selectedRow) return;

      try {
        this.isLoading = true;

        const { TaskType, id } = this.selectedRow;

        // Use different endpoint for Celebrity/المشهور orders
        const normalizedType = TaskType?.toLowerCase();
        const isCelebrity = normalizedType === 'celebrity' || TaskType === 'المشهور';
        const url = isCelebrity 
          ? `/special-order/${id}/request-delete`
          : `/task/${id}/request-delete`;

        const response = await this.$axios.$post(url);

        if (response.status) {
          this.$toast.success(response.message);
          this.fetchData(this.currentPage);
        } else {
          this.$toast.error(response.message);
        }
      } catch (error) {
        this.$toast.error(error.response?.data?.message || "Error occurred");
      } finally {
        this.isLoading = false;
        this.modelValue = false;
        this.selectedRow = null;
      }
    },
  },

  mounted() {
    this.fetchData();
  },

  computed: {
    headers() {
      return [
        `#`,
        this.$t(`tables.TaskName`),
        this.$t(`tables.TaskType`),
        this.$t(`tables.Date`),
        this.$t(`tables.TotalBudget`),
        this.$t(`tables.CompletedUsers`),
        this.$t(`tables.Status`),
      ];
    },
  },

  head() {
    return { title: this.$t(`sideNav.myRequests`) };
  },
};
</script>

<style lang="scss">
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
      min-width: 100px !important;
    }
  }
}
</style>
