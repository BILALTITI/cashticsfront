<template>
  <div>
    <div
      v-if="celebrity"
      class="profile w-full flex lg:justify-between justify-center lg:items-start items-center lg:content-start content-center lg:gap-5 gap-[10px] flex-wrap lg:pb-5 pb-[10px] border-b border-[#D7DCDC] lg:mb-6 mb-3 relative"
    >
      <div
        class="profile-img lg:w-[180px] lg:h-[180px] w-[50px] h-[50px] rounded-full overflow-hidden"
      >
        <img
          :src="celebrity?.avatar || '/img/user.png'"
          onerror="this.src='/img/user.png'"
          class="w-full h-full object-cover object-center"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </div>

      <div
        class="profile-data lg:rtl:pr-3 lg:ltr:pl-3 lg:ltr:border-l lg:rtl:border-r border-[#D7DCDC]"
      >
        <div
          class="flex items-center content-center justify-between flex-wrap gap-4 data-contain"
        >
          <div class="data">
            <h1
              class="text-semiDark lg:text-[28px] text-base font-bold lg:mb-5 mb-2"
            >
              {{ celebrity?.f_name || "" }} {{ celebrity?.l_name || "" }}
            </h1>

            <ul class="flex items-center content-center justify-start gap-2">
              <li class="flex items-center content-center gap-2">
                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  {{ celebrity?.country?.emoji || "" }}
                </span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ celebrity?.country?.name || "" }}
                </span>
              </li>

              <li
                class="flex items-center content-center gap-2 px-2 border-r border-l border-[#D7DCDC]"
              >
                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  {{ celebrity?.services_count || 0 }}
                </span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ $t(`profile.Services`) }}
                </span>
              </li>

              <li class="flex items-center content-center gap-2">
                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ $t(`home.TotalEarning`) }}
                </span>

                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  {{ celebrity?.total_earning || 0 }}
                </span>
              </li>

              <!-- Trust Score Badge -->
              <li
                v-if="trustScore"
                class="w-fit py-1 px-3 bg-primary text-light text-base font-bold rounded-full"
              >
                {{ $t('profile.TrustScore') }}: {{ trustScore.trust_score }}%
              </li>
            </ul>

            <!-- Trust Score Details -->
            <ul
              v-if="trustScore"
              class="flex items-center content-center justify-start gap-3 flex-wrap mt-3"
            >
              <li class="flex items-center content-center gap-2 px-3 py-1 bg-[#E4EDEA] rounded-full">
                <span class="text-[#4C7B67] lg:text-sm text-xs font-normal">
                  {{ $t('profile.ApprovalRate') }}
                </span>

                <span class="text-[#4C7B67] lg:text-sm text-xs font-bold">
                  {{ trustScore.approval_rate }}%
                </span>
              </li>

              <li class="flex items-center content-center gap-2 px-3 py-1 bg-[#DEEBF8] rounded-full">
                <span class="text-[#007AFF] lg:text-sm text-xs font-normal">
                  {{ $t('profile.TotalCompleted') }}
                </span>

                <span class="text-[#007AFF] lg:text-sm text-xs font-bold">
                  {{ trustScore.total_completed }}
                </span>
              </li>

              <li class="flex items-center content-center gap-2 px-3 py-1 bg-[#E4EDEA] rounded-full">
                <span class="text-[#4C7B67] lg:text-sm text-xs font-normal">
                  {{ $t('profile.CleanSubmissions') }}
                </span>

                <span class="text-[#4C7B67] lg:text-sm text-xs font-bold">
                  {{ trustScore.clean_submissions }}
                </span>
              </li>

              <li class="flex items-center content-center gap-2 px-3 py-1 rounded-full"
                :class="trustScore.days_since_last_flag >= 0 ? 'bg-[#E4EDEA]' : 'bg-[#FBEAE4]'"
              >
                <span class="lg:text-sm text-xs font-normal" 
                :class="trustScore.days_since_last_flag >= 0 ? 'text-[#4C7B67]' : 'text-[#E22900]'">
                  {{ $t('profile.DaysSinceLastFlag') }}
                </span>
                <span 
                  class="lg:text-sm text-xs font-bold"
                  :class="trustScore.days_since_last_flag >= 0 ? 'text-[#4C7B67]' : 'text-[#E22900]'"
                >
                  {{ Math.abs(trustScore.days_since_last_flag) }}
                </span>
              </li>
            </ul>
          </div>

          <div class="flex items-center content-center gap-3">
            <nuxt-link
              v-if="celebrity?.type === 'celebrity'"
              :to="localePath(`/dashboard/profile/action?mode=add`)"
            >
              <customButton
                width="bubble-btn w-[180px]"
                :title="$t(`buttons.addService`)"
                img="/img/icons/add.svg"
              />
            </nuxt-link>

            <nuxt-link
              :to="
                localePath(
                  `/dashboard/profile/edit-profile?uuid=${celebrity?.uuid}`
                )
              "
              class="lg:w-[48px] lg:h-[48px] w-[36px] h-[36px] flex items-center"
            >
              <img
                src="/img/icons/edit.svg"
                class="w-full h-full object-contain"
              />
            </nuxt-link>

            <nuxt-link
              :to="
                localePath(`/dashboard/profile/setting?uuid=${celebrity?.uuid}`)
              "
              class="lg:w-[48px] lg:h-[48px] w-[36px] h-[36px] flex items-center"
            >
              <img
                src="/img/icons/setting.svg"
                class="w-full h-full object-contain"
              />
            </nuxt-link>
          </div>
        </div>

        <div class="social-data w-full lg:my-5 my-3">
          <h1 class="text-gray text-base font-bold mb-3">
            {{ $t(`profile.SocialLinks`) }}
          </h1>

          <div class="social flex items-center content-center gap-3">
            <a
              v-for="(item, key) in celebrity?.social_media || {}"
              :key="key"
              class="flex flex-col items-center content-center gap-1"
              :href="item.social_link"
              target="_blank"
            >
              <img
                :src="`/img/socail/${item.social_name}.svg`"
                class="w-6 h-6 object-contain"
                loading="lazy"
                :alt="$t(`app.title`)"
              />

              <span class="lg:text-sm text-xs font-medium text-gray">
                {{ item.followers_numbers }}
              </span>
            </a>
          </div>
        </div>

        <div class="social-data w-full">
          <h1 class="text-gray text-base font-bold mb-3">
            {{ $t(`profile.bio`) }}
          </h1>

          <p class="text-dark font-normal text-base">
            {{ celebrity?.bio || "" }}
          </p>
        </div>
      </div>
    </div>

    <div v-else class="w-full flex justify-center items-center py-10">
      <NoData />
    </div>

    <div v-if="celebrity?.type === 'celebrity'">
      <div
        class="w-full pb-[10px] border-b border-[#E7EDED] flex justify-between items-stretch content-center gap-4 flex-wrap lg:mb-6 mb-4"
      >
        <h1 class="text-semiDark lg:text-[28px] text-lg font-bold">
          {{ $t(`profile.Services`) }}

          <span class="text-gray text-sm font-bold">
            ( {{ celebrity?.services_count || 0 }}
            {{ $t(`profile.Services`) }} )
          </span>
        </h1>

        <div
          class="nav-tab flex items-center gap-2 flex-nowrap overflow-x-scroll"
        >
          <button
            v-for="(tab, index) in translatedTabs"
            :key="index"
            @click="loadServices(index)"
            class="w-fit px-3 py-2 border flex items-center content-center justify-center rounded-[60px] gap-2 relative z-10 overflow-hidden"
            :class="
              activeTab === index
                ? 'border-primary bg-primary bubble-btn'
                : 'border-[#B5B9B9]'
            "
          >
            <img
              v-if="tab.icon"
              :src="tab.icon"
              class="w-5 h-5 object-contain"
              :alt="$t(`app.title`)"
              loading="lazy"
              :style="
                activeTab === index
                  ? 'filter: var(--light-filter)'
                  : 'filter: var(--primary-filter)'
              "
            />

            <span
              class="text-base font-normal"
              :class="activeTab === index ? 'text-light' : 'text-[#B5B9B9]'"
            >
              {{ tab.label }}
            </span>
          </button>
        </div>
      </div>

      <div
        v-for="(tab, index) in translatedTabs"
        :key="index"
        v-show="activeTab === index"
        class="tab-content"
        :class="{ active: activeTab === index }"
      >
        <div v-if="isLoading">
          <CustomLoader />
        </div>
        <div v-else-if="tab.data.length > 0">
          <div class="grid lg:grid-cols-6 grid-cols-2 gap-[14px]">
            <div
              v-for="(content, i) in tab.data"
              :key="i"
              class="service-box w-full p-2 border border-[#E7EDED] lg:rounded-[20px] rounded-lg relative z-10 cursor-pointer"
            >
              <img
                :src="content.img"
                class="w-full lg:h-[140px] object-cover lg:rounded-xl rounded-md object-center"
                loading="lazy"
                :alt="$t(`app.title`)"
              />

              <h3
                class="w-full mt-2 text-semiDark lg:text-base text-sm font-bold"
              >
                {{ content.name }}
              </h3>

              <p class="text-sm text-gray font-normal my-2">
                {{ content.desc }}
              </p>

              <div class="flex items-center content-center justify-between">
                <span
                  class="service-price lg:text-[20px] text-base font-bold text-primary"
                >
                  {{ content.price }}
                </span>

                <div class="flex items-center content-center gap-3">
                  <button
                    @click.prevent="openDeleteModal(content)"
                    class="w-[36px] h-[36px] flex items-center"
                  >
                    <img
                      src="/img/icons/delete.svg"
                      class="w-full h-full object-contain"
                    />
                  </button>

                  <nuxt-link
                    :to="
                      localePath({
                        path: `/dashboard/profile/action`,
                        query: { mode: 'edit', id: content.id },
                      })
                    "
                    class="w-[36px] h-[36px] flex items-center justify-center"
                  >
                    <img
                      src="/img/icons/edit.svg"
                      class="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </nuxt-link>
                </div>
              </div>
            </div>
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

        <div v-else>
          <NoData />
        </div>
      </div>
    </div>

    <!-- مودال تأكيد الحذف -->
    <DoneModal :modelValue="modelValue">
      <div
        class="contain w-full flex flex-col justify-center items-center gap-4"
      >
        <p class="text-semiDark lg:text-base font-bold">
          {{ $t(`modal.AreYouSureToDelete`) }}
        </p>
        <img
          src="/img/icons/delete-modal.svg"
          class="lg:w-[200px] w-[100px] object-contain"
        />
        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="deleteFile()"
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
import NoData from "@/components/core/NoData.vue";
import PaginationComponent from "@/components/core/PaginationComponent.vue";
export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    DoneModal,
    NoData,
    PaginationComponent,
  },

  data() {
    return {
      activeTab: 0,
      isSubmitting: false,
      modelValue: false,
      selectedCard: null,
      celebrity: null,
      isLoading: true,
      trustScore: null,
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
      tabs: [],
    };
  },

  async asyncData({ query, $axios }) {
    try {
      const uuid = query.uuid; // أخذ UUID من الـ query
      if (!uuid) {
        throw new Error("UUID is required");
      }

      // جلب بيانات البروفايل
      const celebrityRes = await $axios.$get(`/show/profile/${uuid}`);
      const userData = celebrityRes.data;

      let tabs = [];
      let pagination = { current_page: 1, last_page: 1, total: 0 };

      // جلب Trust Score
      let trustScore = null;
      try {
        const trustScoreRes = await $axios.$get(`/trust-score`);
        trustScore = trustScoreRes.data || trustScoreRes;
      } catch (e) {
        console.error("Error fetching trust score:", e);
      }

      // لو النوع celebrity هنجلب الخدمات والسوشيال ميديا
      if (userData.type === "celebrity") {
        const [socialsRes, servicesRes] = await Promise.all([
          $axios.$get(`/socials`),
          $axios.$get(`/celebrity/${uuid}/services?page=1`),
        ]);

        pagination = servicesRes.meta || pagination;

        const socialsTabs = socialsRes.data.map((social) => ({
          id: social.id,
          label: social.name,
          icon: social.icon,
          data: [],
          meta: { current_page: 1, last_page: 1, total: 0 },
        }));

        tabs = [
          {
            label: `All Platforms`,
            id: null,
            icon: null,
            data: servicesRes.data.map((item) => ({
              id: item.id,
              img: item.service_name.img,
              name: item.service_name.service_name,
              desc: item.service_details,
              link: item.provider_account,
              price: `$ ${item.price}`,
              type: item.service_name.type || "other",
            })),
            meta: pagination,
          },
          ...socialsTabs,
        ];
      }

      return {
        celebrity: userData || null,
        tabs,
        pagination,
        uuid,
        trustScore,
        isLoading: false,
      };
    } catch (error) {
      console.error("Error fetching data:", error);
      return {
        celebrity: null,
        tabs: [],
        pagination: { current_page: 1, last_page: 1, total: 0 },
        uuid: null,
        trustScore: null,
        isLoading: false,
      };
    }
  },

  methods: {
    async loadServices(tabIndex, page = 1) {
      try {
        this.activeTab = tabIndex;
        const selectedTab = this.tabs[tabIndex];

        this.isLoading = true;
        const response = await this.$axios.$get(
          `/celebrity/${this.uuid}/services`,
          {
            params: {
              social_id: selectedTab.id, // لو عنده ID
              page,
            },
          }
        );

        this.tabs[tabIndex].data = response.data.map((item) => ({
          id: item.id,
          img: item.service_name.img,
          name: item.service_name.service_name,
          desc: item.service_details,
          link: item.provider_account,
          price: `$ ${item.price}`,
          type: item.service_name.type || "other",
        }));

        this.tabs[tabIndex].meta = response.meta;
        this.pagination = response.meta;
      } catch (error) {
        console.error("Error loading services:", error);
      } finally {
        this.isLoading = false;
      }
    },

    changePage(page) {
      this.loadServices(this.activeTab, page);
    },

    openDeleteModal(service) {
      this.selectedCard = service; // حدد الخدمة اللي هتحذف
      this.modelValue = true; // افتح المودال
    },

    async deleteFile() {
      if (!this.selectedCard || !this.selectedCard.id) {
        console.error("Service ID is missing");
        return;
      }

      try {
        this.isSubmitting = true;

        // استدعاء API الحذف
        await this.$axios.$delete(`/services/${this.selectedCard.id}`);

        // بعد الحذف، شيل الخدمة من التاب الحالي
        const activeTabData = this.tabs[this.activeTab].data;
        this.tabs[this.activeTab].data = activeTabData.filter(
          (item) => item.id !== this.selectedCard.id
        );

        // اقفل المودال
        this.modelValue = false;

        this.$toast.success(this.$t("messages.DeleteSuccessfully")); // لو عندك Toast
      } catch (error) {
        console.error("Error deleting service:", error);
        this.$toast.error(this.$t("messages.ErrorOccurred")); // لو عندك Toast
      } finally {
        this.isSubmitting = false;
      }
    },
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
    uuid() {
      return this.$route.params.id;
    },

    socialLinks() {
      return Array.from(
        new Map(
          (this.celebrity?.social_media || []).map((item) => [
            item.social_name,
            item,
          ])
        ).values()
      );
    },

    filteredTabs() {
      return this.tabs.filter(
        (tab) => Array.isArray(tab.data) && tab.data.length
      );
    },

    translatedTabs() {
      return this.tabs.map((tab, index) => {
        if (index === 0) {
          return {
            ...tab,
            label: this.$t(`profile.AllPlatforms`),
          };
        }
        return tab;
      });
    },
  },

  head() {
    return { title: this.$t(`sideNav.celebrities`) };
  },
};
</script>

<style lang="scss" scoped>
.profile {
  .profile-data {
    width: calc(100% - 200px);

    @media (max-width: 992px) {
      width: 100%;

      .data {
        padding-left: 60px;
      }
    }
  }

  .profile-img {
    @media (max-width: 992px) {
      position: absolute;
      top: 0px;
      left: 0px;
    }
  }
}

html[dir="rtl"] {
  .profile {
    @media (max-width: 992px) {
      .profile-data {
        .data {
          padding-right: 60px;
          padding-left: unset;
        }
      }
      .profile-img {
        left: unset;
        right: 0px;
      }
    }
  }
}

.tab-content {
  opacity: 0;
  transition: opacity 0.5s ease-in-out;

  .service-box {
    transition: all 0.3s linear;

    &:hover {
      transform: translateY(-10px);

      h3 {
        color: var(--primary);
      }
    }
  }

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

.popup-contain {
  width: calc(100% - 240px);

  @media (max-width: 992px) {
    width: calc(100% - 62px);
  }
}
</style>
