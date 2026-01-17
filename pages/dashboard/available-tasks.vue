<template>
  <div>
    <div class="w-full">
      <div class="flex items-center content-center justify-between mb-3">
        <CustomHeading
          image="/img/side-nav/available-task.svg"
          :title="$t(`home.LastTasks`)"
          class="mb-0"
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
            width="w-full opacity-bk"
            img="/img/icons/add.svg"
            :title="$t(`buttons.RequestAService`)"
          />
        </nuxt-link>
      </div>

      <div
        class="grid lg:grid-cols-3 grid-cols-1 gap-5 pb-5 border-b border-[#E7EDED] mb-6"
      >
        <form
          class="filter-contain lg:col-start-1 lg:col-end-3 grid lg:grid-cols-3 grid-cols-1 lg:gap-4 gap-2"
          @submit.prevent="applyFilters"
        >
          <formSelect
            class="lg:order-1 order-1"
            :label="$t(`inputs.Country`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            :value="selectedCountry"
            @input="
              (val) => {
                filters.country_id = val ? val.id : null;
              }
            "
          />

          <div
            class="data lg:order-2 order-2 lg:col-start-2 lg:col-end-3 col-start-1 col-end-3 lg:py-0 py-2 lg:border-t-0 border-t border-[#E7EDED]"
          >
            <label class="text-base font-light mb-2 block">
              {{ $t(`inputs.price`) }}
            </label>
            <div
              class="grid grid-cols-2 gap-1 lg:px-2 lg:border-x border-[#E7EDED]"
            >
              <inputField
                v-model="filters.price_from"
                :placeholder="$t(`placeholder.form`)"
                type="number"
                min="0"
                icon="money"
              />
              <inputField
                v-model="filters.price_to"
                :placeholder="$t(`placeholder.to`)"
                type="number"
                min="0"
                icon="money"
              />
            </div>
          </div>

          <div class="grid lg:grid-cols-2 grid-cols-2 lg:order-3 order-3 gap-3">
            <formSelect
              :label="$t(`inputs.Socials`)"
              :placeholder="$t(`placeholder.select`)"
              :options="Socials"
              :value="selectedSocial"
              @input="
                (val) => {
                  filters.social_id = val ? val.id : null;
                }
              "
            />

            <formSelect
              :label="$t(`inputs.AgeGroup`)"
              :placeholder="$t(`placeholder.select`)"
              :options="AgeGroup"
              :value="selectedAge"
              @input="
                (val) => {
                  filters.ageRange_id = val ? val.id : null;
                }
              "
            />
          </div>

          <button type="submit" class="hidden"></button>
        </form>
      </div>

      <div v-if="isLoading">
        <CustomLoader />
      </div>

      <div v-else>
        <div
          v-if="tasks.length > 0"
          class="grid lg:grid-cols-6 grid-cols-2 gap-[14px]"
        >
          <TaskCard
            v-for="(task, i) in tasks"
            :key="i"
            :id="task.id"
            :image="task.image"
            :isFav="task.isFav"
            :title="task.title"
            :current="task.current"
            :total="task.total"
            :price="task.price"
          />
        </div>

        <div v-else>
          <NoData />
        </div>

        <div class="flex justify-end mt-4">
          <PaginationComponent
            v-if="pagination.total > 0 && pagination.last_page > 1"
            :currentPage="pagination.current_page"
            :totalPages="pagination.last_page"
            @page-change="changePage"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TaskCard from "@/components/core/TaskCard.vue";
import NoData from "@/components/core/NoData.vue";
import PaginationComponent from "@/components/core/PaginationComponent.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    TaskCard,
    NoData,
    PaginationComponent,
  },

  data() {
    return {
      isLoading: true,
      countries: [],
      selectedCountry: null,
      Socials: [],
      AgeGroup: [],
      tasks: [],
      debounceTimer: null,

      filters: {
        country_id: null,
        social_id: null,
        price_from: null,
        price_to: null,
        ageRange_id: null,
      },

      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 32,
        total: 0,
      },
    };
  },

  async mounted() {
    // تنفيذ الـ API calls بشكل متسلسل لتجنب البطء
    await this.getCountries();
    await this.getSocials();
    await this.getAgeRanges();
    await this.getTasks();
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

    async getAgeRanges() {
      try {
        const res = await this.$axios.$get("/ageRange");
        if (res.status && res.data) {
          this.AgeGroup = res.data.map((item) => ({
            id: item.id,
            name:
              this.$i18n.locale === "ar"
                ? `من ${item.min_age} إلى ${item.max_age}`
                : `From ${item.min_age} to ${item.max_age}`,
          }));
        }
      } catch (error) {
        console.error("Error fetching age ranges:", error);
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
    async getTasks(filters = {}) {
      try {
        

        const queryParams = new URLSearchParams();

        // إضافة pagination
        queryParams.append("page", this.pagination.current_page);

        if (filters.country_id)
          queryParams.append("country_id", filters.country_id);
        if (filters.social_id)
          queryParams.append("social_id", filters.social_id);
        if (filters.price_from)
          queryParams.append("price_from", filters.price_from);
        if (filters.price_to) queryParams.append("price_to", filters.price_to);
        if (filters.ageRange_id)
          queryParams.append("ageRange_id", filters.ageRange_id);

        const queryString = queryParams.toString()
          ? `?${queryParams.toString()}`
          : "";

          this.isLoading = true;
        await this.$nextTick();

        const res = await this.$axios.$get(`/tasks${queryString}`);

        if (res.status && res.data) {
          // معالجة البيانات إذا كانت paginated
          const tasksData = Array.isArray(res.data)
            ? res.data
            : res.data.data || res.data.tasks || [];

          this.tasks = tasksData.map((task) => ({
            id: task.id,
            image: task.image,
            isFav: task.is_favorite,
            total: task.total_number,
            price: task.amount_per_person,
            title: task.service_name,
            current: task.submission_answers,
            progressPercentage: task.submission_percent,
          }));

          // تحديث pagination إذا كانت موجودة في الـ response
          if (res.data.current_page !== undefined) {
            this.pagination = {
              current_page: res.data.current_page || 1,
              last_page: res.data.last_page || 1,
              per_page: res.data.per_page || 32,
              total: res.data.total || 0,
            };
          }
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
        this.tasks = [];
      } finally {
        this.isLoading = false;
      }
    },

    applyFilters() {
      // إعادة تعيين pagination عند تطبيق فلاتر جديدة
      this.pagination.current_page = 1;
      this.getTasks(this.filters);
    },

    changePage(page) {
      this.pagination.current_page = page;
      this.getTasks(this.filters);
    },
  },

  watch: {
    filters: {
      handler() {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
          // إعادة تعيين pagination عند تغيير الفلاتر
          this.pagination.current_page = 1;
          this.getTasks(this.filters);
        }, 800);
      },
      deep: true,
    },
  },

  computed: {
    selectedCountry() {
      return (
        this.countries.find((c) => c.id === this.filters.country_id) || null
      );
    },
    selectedSocial() {
      return this.Socials.find((s) => s.id === this.filters.social_id) || null;
    },
    selectedAge() {
      return (
        this.AgeGroup.find((a) => a.id === this.filters.ageRange_id) || null
      );
    },
  },

  head() {
    return { title: this.$t(`sideNav.availableTasks`) };
  },
};
</script>
