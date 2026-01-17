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
                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  {{ celebrity?.total_earning || 0 }}
                </span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ $t(`home.TotalEarning`) }}
                </span>
              </li>
            </ul>
          </div>

          <nuxt-link
            v-if="celebrity && celebrity.services_count > 0"
            :to="
              localePath(
                `/dashboard/celebrities/${celebrity?.uuid}/request-service`
              )
            "
          >
            <customButton
              width="bubble-btn lg:w-[229px] w-[180px]"
              :title="$t(`buttons.RequestAService`)"
              img="/img/icons/add.svg"
            />
          </nuxt-link>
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

    <div
      v-if="celebrity"
      class="w-full pb-[10px] border-b border-[#E7EDED] flex justify-between items-stretch content-center gap-4 flex-wrap lg:mb-6 mb-4"
    >
      <h1 class="text-semiDark lg:text-[28px] text-lg font-bold">
        {{ $t(`profile.Services`) }}

        <span class="text-gray text-sm font-bold">
          ( {{ celebrity?.services_count || 0 }} {{ $t(`profile.Services`) }} )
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
            @click="openModal(content)"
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

            <span
              class="service-price lg:text-[20px] text-base font-bold text-primary"
            >
              {{ content.price }}
            </span>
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

    <DoneModal
      :modelValue="modelValue"
      width="lg:w-[800px] w-full lg:py-5 lg:px-5"
    >
      <div
        class="flex-data flex justify-between items-center content-center gap-2 pb-3 border-b border-[#E7EDED] mb-5"
      >
        <h1 class="text-dark lg:text-xl text-base font-bold">
          {{ $t(`profile.ServiceDetails`) }}
        </h1>

        <div
          @click.prevent="modelValue = !modelValue"
          class="flex items-center content-center justify-center cursor-pointer"
        >
          <img
            src="/img/forms/close.svg"
            class="w-6 h-6 object-contain"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>
      </div>

      <div
        v-if="selectedCard"
        class="w-full p-3 pb-5 border border-[#E7EDED] lg:rounded-[20px] rounded-lg flex justify-between lg:items-center lg;content-center items-start content-start flex-wrap lg:gap-5 gap-3 mb-3"
      >
        <img
          :src="selectedCard.img"
          :alt="$t(`app.title`)"
          loading="lazy"
          class="lg:w-[220px] w-[50px] lg:h-[200px] h-[50px] lg:rounded-2xl rounded-md object-center object-cover"
        />

        <div class="popup-contain">
          <h2 class="lg:text-xl text-base font-bold text-semiDark">
            {{ selectedCard.name }}
          </h2>

          <div class="data w-full lg:my-3 my-1">
            <p class="lg:text-base text-sm font-medium text-gray mb-1">
              {{ $t(`profile.ServiceProviderAccount`) }}
            </p>

            <a
              :href="selectedCard.link"
              target="_blank"
              class="text-primary lg:text-base text-xs font-normal underline"
            >
              {{ selectedCard.link }}
            </a>
          </div>

          <p class="lg:text-sm text-xs text-dark font-normal mb-2">
            {{ selectedCard.desc }}
          </p>

          <span class="lg:text-[20px] text-sm font-bold text-primary">
            {{ selectedCard.price }}
          </span>
        </div>
      </div>

      <customButton
        class="ltr:float-right rtl:float-left"
        width="bubble-btn lg:w-[229px] w-[180px]"
        :title="$t(`buttons.RequestAService`)"
        img="/img/icons/add.svg"
        :isLoading="isSubmitting"
        @click="submitData"
      />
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
      isLoading: false,
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
      tabs: [],
    };
  },

  async asyncData({ params, $axios }) {
    try {
      const uuid = params.id;
      const [celebrityRes, socialsRes, servicesRes] = await Promise.all([
        $axios.$get(`/show/profile/${uuid}`),
        $axios.$get(`/socials`),
        $axios.$get(`/celebrity/${uuid}/services?page=1`), // أول صفحة
      ]);

      const meta = servicesRes.meta || {
        current_page: 1,
        last_page: 1,
        total: 0,
      };

      const socialsTabs = socialsRes.data.map((social) => ({
        id: social.id,
        label: social.name,
        icon: social.icon,
        data: [],
        meta: { current_page: 1, last_page: 1, total: 0 }, // لكل تاب meta خاص
      }));

      return {
        celebrity: celebrityRes.data || null,
        tabs: [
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
              type: item.service_name.type || "other", // إضافة نوع الخدمة
              service_details: item.service_details, // إضافة تفاصيل الخدمة
            })),
            meta,
          },
          ...socialsTabs,
        ],
        pagination: meta,
        uuid,
        isLoading: false,
      };
    } catch (error) {
      console.error("Error fetching data:", error);
      return {
        celebrity: null,
        tabs: [],
        pagination: { current_page: 1, last_page: 1, total: 0 },
        uuid: params.id,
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
              social_id: selectedTab.id,
              page,
            },
          }
        );

        this.tabs[tabIndex].data = response.data.map((item) => ({
          id: item.id,
          img: item.service_name?.img,
          name: item.service_name.service_name,
          desc: item.service_details,
          link: item.provider_account,
          price: `$ ${item.price}`,
          type: item.service_name.type || "other", // إضافة نوع الخدمة
          service_details: item.service_details, // إضافة تفاصيل الخدمة
        }));

        // تحديث meta للتاب الحالي
        this.tabs[tabIndex].meta = response.meta;
        this.pagination = response.meta; // عشان PaginationComponent يشتغل
      } catch (error) {
        console.error("Error loading services:", error);
      } finally {
        this.isLoading = false;
      }
    },

    changePage(page) {
      this.loadServices(this.activeTab, page);
    },

    openModal(content) {
      if (!content) {
        console.error("Content is undefined!");
        return;
      }
      this.selectedCard = null;

      this.$nextTick(() => {
        this.selectedCard = content;
        this.modelValue = true;
      });
    },

    async submitData() {
      this.isSubmitting = true;

      // تجهيز البيانات المطلوبة لصفحة complete-order
      const orderData = {
        celebrity: {
          id: this.celebrity.id,
          name: `${this.celebrity.f_name} ${this.celebrity.l_name}`,
          avatar: this.celebrity.avatar,
        },
        services: [
          {
            id: this.selectedCard.id,
            name: this.selectedCard.name,
            price: this.selectedCard.price,
            image: this.selectedCard.img,
            details: "",
            link: "",
            type: this.selectedCard.type || "other", // استخدام نوع الخدمة من البيانات
            question: "",
            answers: [],
            selectedAnswer: null,
            newAnswer: "",
            files: [],
          },
        ],
        totalPrice: parseFloat(this.selectedCard.price.replace("$", "").trim()),
      };

      // حفظ البيانات في localStorage
      localStorage.setItem("orderData", JSON.stringify(orderData));

      // إغلاق الـ modal
      this.modelValue = false;

      // الانتقال لصفحة complete-order
      this.$router.push(
        this.localePath({
          path: "/dashboard/celebrities/complete-order",
        })
      );

      this.isSubmitting = false;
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
      return this.celebrity?.social_media || {};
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
