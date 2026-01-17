<template>
  <div>
    <div
      class="flex items-center content-center justify-between border-b border-[#E7EDED] mb-6"
    >
      <CustomHeading
        image="/img/side-nav/submitted-tasks.svg"
        :title="$t(`sideNav.submittedTasks`)"
        class="mb-0"
      />
    </div>

    <div
      class="grid lg:grid-cols-3 grid-cols-1 gap-5 pb-5 border-b border-[#E7EDED] mb-6"
    >
      <form
        @submit.prevent="fetchData"
        class="filter-contain lg:col-start-1 lg:col-end-3 grid lg:grid-cols-4 grid-cols-2 lg:gap-4 gap-2"
      >
        <formSelect
          id="Socials"
          :label="$t(`inputs.Socials`)"
          :placeholder="$t(`placeholder.select`)"
          :options="Socials"
          v-model="filters.social_id"
          errorMessage=""
        />

        <inputField
          :labelName="$t(`inputs.date`)"
          :placeholder="$t(`placeholder.date`)"
          type="date"
          errorMessage=""
          v-model="filters.created_at"
        />

        <formSelect
          id="Status"
          :label="$t(`inputs.Status`)"
          :placeholder="$t(`placeholder.select`)"
          :options="translatedStatus"
          v-model="filters.status"
          errorMessage=""
        />

        <div>
          <label class="text-base font-light mb-2 block">
            {{ $t(`inputs.price`) }}
          </label>

          <div class="grid grid-cols-2 gap-1">
            <inputField
              :placeholder="$t(`placeholder.form`)"
              type="number"
              icon="money"
              errorMessage=""
              v-model="filters.price_from"
            />

            <inputField
              :placeholder="$t(`placeholder.to`)"
              type="number"
              icon="money"
              errorMessage=""
              v-model="filters.price_to"
            />
          </div>
        </div>
      </form>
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
      :navigateToDetails="shouldNavigate ? navigateToDetails : null"
      :locale="$i18n.locale"
    />
  </div>
</template>

<script>
import TableComponent from "@/components/core/TableComponent.vue";
import NoData from "@/components/core/NoData.vue";
import CustomLoader from "@/components/core/CustomLoader.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    TableComponent,
    NoData,
    CustomLoader,
  },

  data() {
    return {
      currentPage: 1,
      totalPages: 1,
      shouldNavigate: true,
      isLoading: true,
      tableData: [],
      filters: {
        social_id: "",
        created_at: "",
        status: "",
        price_from: "",
        price_to: "",
      },

      Socials: [],

      Status: [
        { id: "pending", name: "Pending", name_ar: "معلق" },
        { id: "completed", name: "Completed", name_ar: "مكتمل" },
        { id: "canceled", name: "Canceled", name_ar: "ملغي" },
        { id: "processing", name: "Processing", name_ar: "قيد المعالجة" },
      ],
    };
  },

  async mounted() {
    // تنفيذ الـ API calls بشكل متسلسل لتجنب البطء
    await this.getSocials();
    await this.fetchData();
  },

  watch: {
    filters: {
      handler() {
        // ✅ كل مرة الفلاتر تتغير نلغي المؤقت السابق
        if (this.debounceTimer) {
          clearTimeout(this.debounceTimer);
        }

        // ✅ نعمل مؤقت جديد عشان يستنى المستخدم يخلص كتابة
        this.debounceTimer = setTimeout(() => {
          this.fetchData(1); // ✅ الفلترة تبدأ من الصفحة الأولى
        }, 500); // ✅ وقت التأخير نصف ثانية
      },
      deep: true,
    },
  },

  methods: {
    async fetchData(page = 1) {
      this.isLoading = true;
      console.log("Fetching page:", page);

      try {
        const params = { ...this.filters };

        if (params.status && typeof params.status === "object") {
          params.status = params.status.id;
        }

        if (params.social_id && typeof params.social_id === "object") {
          params.social_id = params.social_id.id;
        }

        console.log("Params:", params);

        const response = await this.$axios.$get(`/submitted-tasks`, { params: { page, ...params } });
        console.log("API Response:", response);

        if (response.status && response.data && response.data.length) {
          this.tableData = response.data.map((item, index) => {
            const task = item.task || {};
            const social = task.social || {};
            
            console.log("Item:", item);
            console.log("Task:", task);
            console.log("Social:", social);

            return {
              id: item.id,
              "#": (page - 1) * 10 + index + 1, // حساب صحيح للترقيم
              SocialChannel: {
                name: social.name || "-",
                icon: social.icon || ""
              },
              TaskName: task.service_name || "-",
              dateTime: this.formatDateTime(item.created_at),
              status: item.status || "-", // إرسال الـ ID الأصلي بدلاً من النص المترجم
              Earning: task.earning_amount || 0,
            };
          });

          console.log("Table Data:", this.tableData);

          this.totalPages = response.meta?.last_page || 1;
          this.currentPage = response.meta?.current_page || 1;
        } else {
          console.warn("No data returned from API");
          this.tableData = [];
        }
      } catch (error) {
        console.error("Fetch Data Error:", error);
        this.tableData = [];
      } finally {
        this.isLoading = false;
      }
    },

    async getSocials() {
      try {
        const res = await this.$axios.$get("/socials");
        if (res.status && res.data) {
          this.Socials = res.data.map((social) => ({
            id: social.id,
            name: social.name, // لو عندك ترجمة حسب اللغة ممكن تستخدم i18n
            icon: social.icon,
          }));
        }
      } catch (error) {
        console.error("Error fetching socials:", error);
      }
    },

    navigateToDetails(row) {
      if (row && row.id) {
        this.$router.push(
          this.localePath(`/dashboard/submitted-tasks/${row.id}/submitted-task-details`)
        );
      }
    },

    getStatusText(status) {
      const statusItem = this.Status.find(s => s.id === status);
      if (!statusItem) return status || "-";
      
      // إرجاع النص حسب اللغة الحالية
      return this.$i18n.locale === 'ar' ? statusItem.name_ar : statusItem.name;
    },

    // ✅ تنسيق التاريخ والوقت
    formatDateTime(dateString) {
      if (!dateString) return "-";
      
      // إذا كانت الصيغة جاهزة (مثل: "24/11/2025 - 10:25 am")، استخدمها مباشرة
      if (typeof dateString === 'string' && dateString.includes('/') && dateString.includes('-')) {
        return dateString;
      }
      
      // إذا كانت ISO format أو صيغة أخرى، قم بتحويلها
      try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
          return dateString; // إذا فشل التحويل، أرجع النص الأصلي
        }
        
        // تنسيق التاريخ والوقت
        const options = {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        };
        
        return date.toLocaleDateString("ar-EG", options);
      } catch (error) {
        return dateString; // في حالة الخطأ، أرجع النص الأصلي
      }
    },
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },

    headers() {
      return [
        `#`,
        this.$t(`tables.SocialChannel`),
        this.$t(`tables.TaskName`),
        this.$t(`tables.DateTime`),
        this.$t(`tables.Status`),
        this.$t(`tables.Earning`),
      ];
    },

    translatedStatus() {
      return this.Status.map(status => ({
        id: status.id,
        name: this.$i18n.locale === 'ar' ? status.name_ar : status.name
      }));
    },
  },

  head() {
    return { title: this.$t(`sideNav.submittedTasks`) };
  },
};
</script>
