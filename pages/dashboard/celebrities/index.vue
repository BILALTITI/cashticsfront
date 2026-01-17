<template>
  <div>
    <div class="w-full">
      <div
        class="flex items-center content-center justify-between pb-0 border-b border-[#E7EDED] mb-6"
      >
        <CustomHeading
          image="/img/side-nav/celebrities.svg"
          :title="$t(`sideNav.celebrities`)"
          class="mb-0"
        />
      </div>

      <div
        class="grid lg:grid-cols-3 grid-cols-1 gap-5 pb-5 border-b border-[#E7EDED] mb-6"
      >
        <form
          class="filter-contain lg:col-start-1 lg:col-end-3 grid lg:grid-cols-3 grid-cols-1 lg:gap-4 gap-2"
        >
          <formSelect
            id="country"
            :label="$t(`inputs.Country`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            v-model="selectedCountry"
            @input="onCountryChange"
          /> 
        </form>
      </div>

      <div v-if="isLoading">
        <CustomLoader />
      </div>
      <div v-else>
        <div v-if="celebrities.length > 0" class="grid xl:grid-cols-9 lg:grid-cols-8 grid-cols-2 gap-[10px]">
          <CelebritiesCard
            v-for="(celebrity, i) in celebrities"
            :key="i"
            :uuid="celebrity.uuid"
            :image="celebrity.image"
            :name="celebrity.name"
            :flag="celebrity.flag"
            :country="celebrity.country"
            :socials="celebrity.socials"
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
import CelebritiesCard from "@/components/core/CelebritiesCard.vue";
import PaginationComponent from "@/components/core/PaginationComponent.vue";
import NoData from "@/components/core/NoData.vue";
export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    CelebritiesCard,
    PaginationComponent,
    NoData,
  },

  data() {
    return {
      isLoading: true,
      countries: [],
      selectedCountry: null,
      celebrities: [],
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: 32,
        total: 0,
      },
    };
  },

  mounted() {
    this.getCountries();
    this.getCelebrities(); // أول مرة يجيب كل البيانات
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

    async getCelebrities(page = 1, countryId = null) {
      try {
        this.isLoading = true;
        let url = `/celebrities?page=${page}`;
        if (countryId) {
          url += `&country_id=${countryId}`;
        }

        const res = await this.$axios.$get(url);
        if (res.status && res.data) {
          this.celebrities = res.data.map((item) => ({
            uuid: item.uuid,
            image: item.avatar,
            name: `${item.f_name} ${item.l_name}`,
            flag: item.country?.emoji || "",
            country: item.country?.name || "",
            socials: item.social_media.reduce((acc, social) => {
              acc[social.social_name] = `${social.followers_numbers}`;
              return acc;
            }, {}),
          }));

          // تحديث بيانات الـ pagination
          this.pagination = {
            current_page: res.meta.current_page,
            last_page: res.meta.last_page,
            per_page: res.meta.per_page,
            total: res.meta.total,
          };
        }
      } catch (error) {
        console.error("Error fetching celebrities:", error);
      } finally {
        this.isLoading = false;
      }
    },

    changePage(page) {
      if (page > 0 && page <= this.pagination.last_page) {
        this.getCelebrities(page, this.selectedCountry?.id);
      }
    },

    onCountryChange(val) {
      this.selectedCountry = val;
      this.pagination.current_page = 1; // إعادة التهيئة لأول صفحة
      this.getCelebrities(1, val?.id);
    },
  },

  head() {
    return { title: this.$t(`sideNav.celebrities`) };
  },
};
</script>
