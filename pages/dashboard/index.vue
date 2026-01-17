<template>
  <div>
    <div
      class="message w-full lg:p-8 p-4 rounded-[20px] text-center bg-[#E4EDEA] bg-cover bg-no-repeat flex flex-col lg:gap-6 gap-4"
      style="background-image: url('/img/backgrounds/bubbles.svg')"
    >
      <h1
        v-html="$t(`home.messageTitle`)"
        class="lg:text-3xl text-lg text-semiDark font-medium"
      ></h1>

      <p class="text-gray lg:text-base text-sm font-light">
        {{ $t(`home.messageDescription`) }}
      </p>

      <div
        class="flex items-center content-center justify-center lg:gap-5 gap-2 mt-1"
      >
        <nuxt-link
          class="lg:w-[229px] w-1/2 block"
          :to="localePath('/dashboard/available-tasks')"
        >
          <customButton
            width="bubble-btn w-full"
            :title="$t(`buttons.PerformTasks`)"
            img="/img/side-nav/available-task.svg"
          />
        </nuxt-link>

        <nuxt-link
          class="lg:w-[229px] w-1/2 block"
          :to="
            localePath({
              path: `/dashboard/my-requests/actions`,
            })
          "
        >
          <customButton
            width="bubble-btn w-full"
            :title="$t(`buttons.RequestAService`)"
            img="/img/icons/add.svg"
          />
        </nuxt-link>
      </div>
    </div>

    <div
      class="grid lg:grid-cols-3 grid-cols-1 lg:gap-6 gap-4 lg:py-6 py-5 border-b border-[#E7EDED]"
    >
      <balanceCard
        img="/img/balance/wallet.svg"
        :money="`$ ${wallet.total_balance}`"
        :title="$t(`home.TotalBalance`)"
      />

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
          <nuxt-link :to="localePath('/dashboard/wallet/withdraw-balance')">
            <customButton
              width="w-[91px]"
              :title="$t(`buttons.Withdraw`)"
              style="height: 27px !important"
            />
          </nuxt-link>
        </template>
      </balanceCard>
    </div>

    <div class="w-full lg:pt-[46px] pt-7">
      <div class="flex items-center content-center justify-between mb-3">
        <CustomHeading
          image="/img/side-nav/available-task.svg"
          :title="$t(`home.LastTasks`)"
          class="mb-0"
        />

        <nuxt-link
          :to="localePath({ path: '/dashboard/available-tasks' })"
          class="lg:hidden block"
        >
          <customButton
            width="w-[111px] opacity-bk"
            :title="$t(`buttons.ViewAll`)"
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

        <div class="lg:flex hidden items-end content-end justify-end">
          <nuxt-link :to="localePath({ path: '/dashboard/available-tasks' })">
            <customButton
              width="w-[111px] opacity-bk"
              :title="$t(`buttons.ViewAll`)"
            />
          </nuxt-link>
        </div>
      </div>

      <div v-if="isLoading">
        <CustomLoader />
      </div>
      <div v-else-if="tasks.length > 0" class="grid lg:grid-cols-6 grid-cols-2 gap-[14px]">
        <TaskCard
          v-for="(task, i) in tasks.slice(0, 6)"
          :key="i"
          :id="task.id"
          :image="task.image"
          :isFav="task.isFav"
          :title="task.title"
          :current="task.current"
          :total="task.total"
          :price="task.price"
          :progressPercentage="task.progressPercentage"
        />
      </div>
      <div v-else>
        <NoData />
      </div>
    </div>

    <div class="w-full lg:pt-[46px] pt-7">
      <div class="flex items-center content-center justify-between mb-3">
        <CustomHeading
          image="/img/side-nav/celebrities.svg"
          :title="$t(`home.TopCelebrities`)"
          class="mb-0"
        />

        <nuxt-link
          :to="localePath({ path: '/dashboard/celebrities' })"
          class="lg:hidden block"
        >
          <customButton
            width="w-[111px] opacity-bk"
            :title="$t(`buttons.ViewAll`)"
          />
        </nuxt-link>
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
            @input="(val) => getCelebrities(val.id)"
          />
        </form>

        <div class="lg:flex hidden items-end content-end justify-end">
          <nuxt-link :to="localePath({ path: '/dashboard/celebrities' })">
            <customButton
              width="w-[111px] opacity-bk"
              :title="$t(`buttons.ViewAll`)"
            />
          </nuxt-link>
        </div>
      </div>

      <div v-if="isLoading">
        <CustomLoader />
      </div>
      
      <div v-else-if="celebrities.length > 0" class="grid lg:grid-cols-9 grid-cols-2 gap-[10px]">
        <CelebritiesCard
          v-for="(celebrity, i) in celebrities.slice(0, 18)"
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
    </div>
  </div>
</template>

<script>
import balanceCard from "@/components/core/BalanceCard.vue";
import TaskCard from "@/components/core/TaskCard.vue";
import NoData from "@/components/core/NoData.vue";
import CelebritiesCard from "@/components/core/CelebritiesCard.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    balanceCard,
    TaskCard,
    CelebritiesCard,
    NoData,
  },

  data() {
    return {
      wallet: {
        total_balance: 0,
        pending_balance: 0,
        withdrawable_profit: 0,
      },
      isLoading: true,
      countries: [],
      celebrities: [],
      tasks: [],
      Socials: [],
      AgeGroup: [],
      debounceTimer: null,
      filters: {
        country_id: null,
        social_id: null,
        price_from: null,
        price_to: null,
        ageRange_id: null,
      },
    };
  },

  async mounted() {
    // تنفيذ الـ API calls بشكل متسلسل لتجنب البطء
    await this.getWalletData();
    await this.getCountries();
    await this.getSocials();
    await this.getAgeRanges();
    await this.getCelebrities();
    await this.getTasks();
  },

  methods: {
    async getWalletData() {
      try {
        const res = await this.$axios.$get("/user-wallet");
        if (res.status && res.data) {
          this.wallet = res.data;
        }
      } catch (error) {
        console.error("Error fetching wallet data:", error);
      }
    },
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

    async getCelebrities(countryId = null) {
      try {
        this.isLoading = true;
        let url = "/topCelebrities";
        if (countryId) {
          url += `?country_id=${countryId}`;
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
        }
      } catch (error) {
        console.error("Error fetching celebrities:", error);
      } finally {
        this.isLoading = false;
      }
    },

    async getTasks(filters = {}) {
      try {
        this.isLoading = true;

        const queryParams = new URLSearchParams();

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

        const res = await this.$axios.$get(`/latest-tasks${queryString}`);

        if (res.status && res.data) {
          this.tasks = res.data.map((task) => ({
            id: task.id,
            image: task.image,
            isFav: task.is_favorite,
            total: task.total_number,
            price: task.amount_per_person,
            title: task.service_name,
            current: task.submission_answers,
            progressPercentage: task.submission_percent,
          }));
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      } finally {
        this.isLoading = false;
      }
    },

    applyFilters() {
      this.getTasks(this.filters);
    },
  },

  watch: {
    filters: {
      handler() {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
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
    return { title: this.$t(`sideNav.home`) };
  },
};
</script>
