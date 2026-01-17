<template>
  <div>
    <div class="table-responsive overflow-x-auto">
      <table class="min-w-full">
        <thead>
          <tr>
            <th
              v-for="header in headers"
              :key="header"
              class="py-5 px-3 ltr:text-left rtl:text-right border-b border-[#D7DCDC] font-medium text-[#868989] head relative z-10 text-base"
            >
              {{ header }}
            </th>

            <th
              v-if="showActions"
              class="py-5 px-3 text-left border-b border-[#D7DCDC] font-medium text-[#868989] head relative z-10 text-base"
            >
              <img
                src="/img/icons/actions.svg"
                class="w-6 h-6 object-contain block"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(row, index) in data"
            :key="index"
            class="row-data relative z-10"
            :class="navigateToDetails ? `cursor-pointer` : ``"
            @click="navigateToDetails ? navigateToDetails(row) : null"
            :data-id="row._id"
          >
            <td
              v-for="(value, key) in row"
              v-if="!String(key).startsWith('_')"
              :key="key"
              class="lg:py-5 py-3 lg:px-3 px-2 relative z-10"
            >
              <!-- TYPE Column -->
              <div
                v-if="key === 'type'"
                :style="{
                  backgroundColor:
                    typeStyles[value?.toLowerCase()]?.bg || '#fff',
                }"
                class="flex items-center content-center justify-center gap-1 py-[4px] px-[6px] rounded w-fit min-w-[100px]"
              >
                <span
                  :style="{
                    color: typeStyles[value?.toLowerCase()]?.color || '#000',
                  }"
                  class="text-base font-medium"
                >
                  {{ typeStyles[value?.toLowerCase()]?.[locale] || value }}
                </span>

                <img
                  v-if="typeStyles[value?.toLowerCase()]?.icon"
                  :src="typeStyles[value?.toLowerCase()]?.icon"
                  class="w-4 h-4 object-contain"
                />
              </div>

              <!-- STATUS Column -->
              <div
                v-else-if="key === 'status'"
                :style="{
                  backgroundColor: getStatusStyle(value).bg,
                }"
                class="flex items-center content-center justify-center gap-1 py-[4px] px-[6px] rounded w-fit min-w-[100px]"
              >
                <span
                  :style="{
                    color: getStatusStyle(value).color,
                  }"
                  class="text-base font-medium"
                >
                  {{ getStatusText(value) }}
                </span>
              </div>

              <!-- SOCIAL CHANNEL Column -->
              <div
                v-else-if="key === 'SocialChannel'"
                class="flex items-center content-center gap-2"
              >
                <template v-if="value && value.icon">
                  <img
                    :src="value.icon"
                    class="w-5 h-5 object-contain"
                    loading="lazy"
                    :alt="value.name || 'Social Media'"
                  />
                  <span class="text-base font-medium text-primary">
                    {{ value.name || "-" }}
                  </span>
                </template>
                <template v-else>
                  <span class="text-base font-medium text-primary">
                    {{ value?.name || value || "-" }}
                  </span>
                </template>
              </div>

              <div v-else-if="key === 'ConfirmationImgLink'">
                <a v-if="value && value !== '-'" :href="value" target="_blank">
                  <img
                    :src="value"
                    class="w-14 h-14 rounded object-cover border border-gray-300"
                    loading="lazy"
                    alt="confirmation"
                  />
                </a>

                <span v-else class="text-base font-medium">-</span>
              </div>

              <!-- ACCOUNT LINK Column -->
              <div v-else-if="key === 'AccountLink'">
                <a
                  v-if="value && value !== '-'"
                  :href="value"
                  target="_blank"
                  class="text-primary hover:underline text-base font-medium"
                >
                  {{ locale === 'ar' ? 'زيارة الحساب' : 'Visit Account' }}
                </a>
                <span v-else class="text-base font-medium">-</span>
              </div>

              <!-- DEFAULT Column -->
              <span v-else class="text-base font-medium">
                {{ value || "-" }}
              </span>
            </td>

            <td
              v-if="showActions"
              class="lg:py-5 py-3 lg:px-3 px-2 relative z-10"
            >
              <slot :row="row" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center justify-end">
      <PaginationComponent
        :currentPage="currentPage"
        :totalPages="totalPages"
        @page-change="changePage"
      />
    </div>
  </div>
</template>

<script>
import PaginationComponent from "./PaginationComponent.vue";

export default {
  props: {
    headers: Array,
    data: Array,
    currentPage: Number,
    totalPages: Number,
    showActions: Boolean,
    socialChannels: { type: Object, required: false },
    locale: { type: String, default: "en" },
    navigateToDetails: {
      typeof: Function,
      required: false,
    },
  },
  methods: {
    changePage(newPage) {
      this.$emit("page-change", newPage);
    },

    getStatusText(status) {
      if (!status) return "-";

      // البحث في الحالات المعرفة
      const statusItem = this.statusStyles[status?.toLowerCase()];
      if (statusItem) {
        return this.locale === "ar" ? statusItem.ar : statusItem.en;
      }

      // إذا لم توجد في الحالات المعرفة، نتحقق من النصوص العربية والإنجليزية
      const statusLower = status.toLowerCase();

      // التحقق من النصوص العربية
      if (statusLower === "معلق" || statusLower === "في الانتظار") {
        return this.locale === "ar" ? "معلق" : "Pending";
      }
      if (statusLower === "مكتمل" || statusLower === "مكتملة") {
        return this.locale === "ar" ? "مكتمل" : "Completed";
      }
      if (
        statusLower === "قيد المعالجة" ||
        statusLower === "قيد التنفيذ" ||
        statusLower === "معالجة"
      ) {
        return this.locale === "ar" ? "قيد المعالجة" : "Processing";
      }
      if (
        statusLower === "ملغي" ||
        statusLower === "ملغى" ||
        statusLower === "ملغية"
      ) {
        return this.locale === "ar" ? "ملغي" : "Canceled";
      }
      if (statusLower === "مرفوض" || statusLower === "مرفوضة") {
        return this.locale === "ar" ? "مرفوض" : "Rejected";
      }
      if (statusLower === "موافق عليه" || statusLower === "موافقة") {
        return this.locale === "ar" ? "موافق عليه" : "Approved";
      }

      // التحقق من النصوص الإنجليزية
      if (statusLower === "pending") {
        return this.locale === "ar" ? "معلق" : "Pending";
      }
      if (statusLower === "completed") {
        return this.locale === "ar" ? "مكتمل" : "Completed";
      }
      if (statusLower === "processing" || statusLower === "in progress") {
        return this.locale === "ar" ? "قيد المعالجة" : "Processing";
      }
      if (statusLower === "canceled" || statusLower === "cancelled") {
        return this.locale === "ar" ? "ملغي" : "Canceled";
      }
      if (statusLower === "rejected") {
        return this.locale === "ar" ? "مرفوض" : "Rejected";
      }
      if (statusLower === "approved") {
        return this.locale === "ar" ? "موافق عليه" : "Approved";
      }
      if (
        statusLower === "stopped" ||
        statusLower === "paused" ||
        statusLower === "متوقف" ||
        statusLower === "متوقفة" ||
        statusLower === "متوقفه" ||
        statusLower === "موقوف"
      ) {
        return this.locale === "ar" ? "متوقفة" : "Stopped";
      }

      // إذا لم توجد في أي من الحالات، نرجع النص كما هو
      return status;
    },

    getStatusStyle(status) {
      if (!status) return { bg: "#eee", color: "#000" };

      // البحث في الحالات المعرفة
      const statusItem = this.statusStyles[status?.toLowerCase()];
      if (statusItem) {
        return { bg: statusItem.bg, color: statusItem.color };
      }

      // التحقق من النصوص العربية والإنجليزية
      const statusLower = status.toLowerCase();

      // الحالات المعلقة
      if (
        statusLower === "معلق" ||
        statusLower === "في الانتظار" ||
        statusLower === "pending"
      ) {
        return { bg: "#E7EDED", color: "#141414" };
      }

      // الحالات المكتملة
      if (
        statusLower === "مكتمل" ||
        statusLower === "مكتملة" ||
        statusLower === "completed"
      ) {
        return { bg: "#E4EDEA", color: "#4C7B67" };
      }

      // الحالات قيد المعالجة
      if (
        statusLower === "قيد المعالجة" ||
        statusLower === "قيد التنفيذ" ||
        statusLower === "جاري التنفيذ" ||
        statusLower === "معالجة" ||
        statusLower === "processing" ||
        statusLower === "in progress"
      ) {
        return { bg: "#DEEBF8", color: "#007AFF" };
      }

      // الحالات الملغية
      if (
        statusLower === "ملغي" ||
        statusLower === "ملغى" ||
        statusLower === "ملغية" ||
        statusLower === "canceled" ||
        statusLower === "cancelled"
      ) {
        return { bg: "#FBEAE4", color: "#E22900" };
      }

      // الحالات المرفوضة
      if (
        statusLower === "مرفوض" ||
        statusLower === "مرفوضة" ||
        statusLower === "rejected"
      ) {
        return { bg: "#FBEAE4", color: "#E22900" };
      }

      // الحالات الموافق عليها
      if (
        statusLower === "موافق عليه" ||
        statusLower === "موافقة" ||
        statusLower === "approved"
      ) {
        return { bg: "#E4EDEA", color: "#4C7B67" };
      }

      // الحالات المتوقفة
      if (
        statusLower === "stopped" ||
        statusLower === "paused" ||
        statusLower === "متوقف" ||
        statusLower === "متوقفة" ||
        statusLower === "متوقفه" ||
        statusLower === "موقوف"
      ) {
        return { bg: "#FEF3C7", color: "#D97706" };
      }

      // الحالة الافتراضية
      return { bg: "#eee", color: "#000" };
    },
  },
  components: {
    PaginationComponent,
  },

  computed: {
    typeStyles() {
      return {
        earning: {
          bg: "#E4EDEA",
          icon: require("@/assets/icons/earing.svg"),
          color: "#4C7B67",
          en: "Earning",
          ar: "أرباح",
        },
        request: {
          bg: "#FBEAE4",
          icon: require("@/assets/icons/up-arrow.svg"),
          color: "#E22900",
          en: "Request",
          ar: "طلب",
        },
        withdraw: {
          bg: "#FBEAE4",
          icon: require("@/assets/icons/up-arrow.svg"),
          color: "#E22900",
          en: "Withdraw",
          ar: "سحب",
        },
      };
    },
    statusStyles() {
      return {
        pending: {
          bg: "#E7EDED",
          color: "#141414",
          en: "Pending",
          ar: "معلق",
        },
        completed: {
          bg: "#E4EDEA",
          color: "#4C7B67",
          en: "Completed",
          ar: "مكتمل",
        },
        processing: {
          bg: "#DEEBF8",
          color: "#007AFF",
          en: "Processing",
          ar: "قيد المعالجة",
        },
        canceled: {
          bg: "#FBEAE4",
          color: "#E22900",
          en: "Canceled",
          ar: "ملغي",
        },
        // إضافة حالات أخرى محتملة
        in_progress: {
          bg: "#DEEBF8",
          color: "#007AFF",
          en: "In Progress",
          ar: "قيد التنفيذ",
        },
        rejected: {
          bg: "#FBEAE4",
          color: "#E22900",
          en: "Rejected",
          ar: "مرفوض",
        },
        approved: {
          bg: "#E4EDEA",
          color: "#4C7B67",
          en: "Approved",
          ar: "موافق عليه",
        },
        stopped: {
          bg: "#FEF3C7",
          color: "#D97706",
          en: "Stopped",
          ar: "متوقفة",
        },
        paused: {
          bg: "#FEF3C7",
          color: "#D97706",
          en: "Paused",
          ar: "متوقفة",
        },
      };
    },
    socialChannelsData() {
      return {
        Facebook: {
          icon: require("@/assets/socail/facebook.svg"),
          en: "Facebook",
          ar: "فيس بوك",
        },
        Instagram: {
          icon: require("@/assets/socail/instagram.svg"),
          en: "Instagram",
          ar: "انتسغرام",
        },
        SnapChat: {
          icon: require("@/assets/socail/snapchat.svg"),
          en: "SnapChat",
          ar: "سناب شات",
        },
        thread: {
          icon: require("@/assets/socail/thread.svg"),
          en: "thread",
          ar: "ثريد",
        },
        tiktok: {
          icon: require("@/assets/socail/tiktok.svg"),
          en: "tiktok",
          ar: "تيكتوك",
        },
        X: {
          icon: require("@/assets/socail/x.svg"),
          en: "X",
          ar: "اكس",
        },
        Youtube: {
          icon: require("@/assets/socail/youtube.svg"),
          en: "Youtube",
          ar: "يوتيوب",
        },
      };
    },
  },
};
</script>

<style lang="scss">
.table-responsive {
  table {
    table-layout: auto;

    td,
    th {
      white-space: nowrap;
      &::after {
        content: "";
        position: absolute;
        width: 1px;
        height: 50%;
        top: 25%;
        right: 0px;
        background-color: #d7dcdc;
      }

      &:last-child::after {
        display: none;
      }

      &:nth-child(2) {
        text-align: center;
      }
    }

    /* إخفاء العمود الأول (id) */
    td:first-child {
      display: none !important;
    }

    .row-data {
      &::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 90%;
        background-color: #f3f8f6;
        border-radius: 50px;
        top: 5%;
        left: 0;
        z-index: -1;
      }

      &:nth-child(even)::after {
        background-color: #f8fafa;
      }
    }
  }

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  &::-webkit-scrollbar-thumb:hover,
  &::-webkit-scrollbar-thumb {
    background: rgba($color: #000000, $alpha: 0.6) !important;
  }
}

html[dir="rtl"] {
  .table-responsive {
    table {
      td,
      th {
        &::after {
          right: unset;
          left: 0;
        }
      }
    }
  }
}
</style>
