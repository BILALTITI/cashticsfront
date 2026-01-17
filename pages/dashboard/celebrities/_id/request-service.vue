<template>
  <div>
    <div class="flex items-center content-center gap-4 lg:mb-8 mb-5">
      <button @click="goBack()" class="w-[40px] h-[40px] flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>

      <h1 class="lg:text-3xl text-xl font-bold text-semiDark -mt-1">
        {{ $t(`buttons.RequestAService`) }}
      </h1>
    </div>

    <div
      class="profile w-full flex lg:justify-between justify-center items-center content-center lg:gap-5 gap-[10px] flex-wrap lg:mb-6 mb-3 relative"
    >
      <div
        class="profile-img lg:w-[100px] lg:h-[100px] w-[50px] h-[50px] rounded-full overflow-hidden"
      >
        <img
          :src="celebrity.avatar || '/img/user.png'"
          onerror="this.src='/img/user.png'"
          class="w-full h-full object-cover object-center"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </div>

      <div class="profile-data">
        <div class="flex items-center content-center justify-between flex-wrap gap-4 data-contain">
          <div class="data">
            <h1 class="text-semiDark lg:text-[28px] text-base font-bold lg:mb-5 mb-2">
              {{ celebrity.f_name }} {{ celebrity.l_name }}
            </h1>

            <ul
              class="flex items-center content-center justify-start gap-2 lg:rtl:pr-3 lg:ltr:pl-3 lg:ltr:border-l lg:rtl:border-r border-[#D7DCDC]"
            >
              <li class="flex items-center content-center gap-2">
                <span class="text-dark text-lg">{{ celebrity.country.emoji }}</span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ celebrity.country.name }}
                </span>
              </li>

              <li
                class="flex items-center content-center gap-2 px-2 border-r border-l border-[#D7DCDC]"
              >
                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  {{ celebrity.services_count || 0 }}
                </span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ $t(`profile.Services`) }}
                </span>
              </li>

              <li class="flex items-center content-center gap-2">
                <span class="text-dark lg:text-lg text-[12px] font-bold">
                  $ {{ celebrity.total_earning }}
                </span>

                <span class="text-gray lg:text-base text-[10px] font-normal">
                  {{ $t(`home.TotalEarning`) }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div
      class="w-full pb-[10px] border-b border-[#E7EDED] flex justify-between items-stretch content-center gap-4 flex-wrap lg:mb-6 mb-4"
    >
      <h1 class="text-semiDark lg:text-[28px] text-lg font-bold">
        {{ $t(`profile.Services`) }}

        <span class="text-gray text-sm font-bold">
          ( {{ celebrity.services_count || 0 }} {{ $t(`profile.Services`) }} )
        </span>
      </h1>
    </div>

    <div class="grid lg:grid-cols-2 grid-cols-1 gap-4">
      <div
        v-for="(service, index) in services"
        :key="index"
        class="request-box w-full p-2 rounded-full flex justify-between items-center content-center border border-[#E7EDED] gap-2"
      >
        <img
          :src="service.image"
          :alt="$t(`app.title`)"
          loading="lazy"
          class="w-[60px] h-[60px] object-cover rounded-full"
        />

        <div class="data-contain flex justify-between items-center content-center flex-wrap">
          <div class="data">
            <h2 class="text-semiDark lg:text-base text-sm font-medium lg:mb-1 mb-1">
              {{ service.name }}
            </h2>

            <span class="text-primary lg:text-xl text-lg font-bold"> ${{ service.price }} </span>
          </div>

          <div class="flex w-[148px] h-[50px] p-1 rounded-full border border-[#E7EDED]">
            <button
              @click="decreaseCount(service)"
              class="w-[40px] h-[40px] rounded-full bg-[#F8FAFA] text-[#868989] text-lg font-normal hover:bg-[#E4EDEA] hover:text-primary"
            >
              -
            </button>

            <input
              min="0"
              type="number"
              class="text-center text-base font-normal"
              style="width: calc(100% - 80px)"
              v-model="service.count"
            />

            <button
              @click="increaseCount(service)"
              class="w-[40px] h-[40px] rounded-full bg-[#F8FAFA] text-[#868989] text-lg font-normal hover:bg-[#E4EDEA] hover:text-primary"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="total-price w-full lg:mt-6 mt-4 lg:p-5 p-3 border border-[#D7DCDC] rounded-2xl flex items-center content-center justify-between"
    >
      <div class="price-contain">
        <p class="text-gray font-normal text-base mb-[2px]">
          {{ $t(`profile.totalPrice`) }}
        </p>

        <p class="text-primary font-bold text-2xl">${{ totalPrice }}</p>
      </div>

      <customButton
        width="bubble-btn lg:w-[117px] w-[100px]"
        :title="$t(`buttons.continue`)"
        :isLoading="isSubmitting"
        @click="submitData"
      />
    </div>
  </div>
</template>

<script>
export default {
  layout: `dashboard`,
  scrollToTop: true,

  data() {
    return {
      isSubmitting: false,
      services: [],
    };
  },

  async asyncData({ params, $axios }) {
    try {
      const uuid = params.id;

      const [celebrityRes, servicesRes] = await Promise.all([
        $axios.$get(`/show/profile/${uuid}`),
        $axios.$get(`/celebrity/${uuid}/services?page=1`),
      ]);

      return {
        celebrity: celebrityRes.data,
        services: servicesRes.data.map(service => ({
          id: service.id,
          image: service.image,
          name: service.service_name.service_name,
          type: service.service_name.type,
          price: service.price,
          count: 0, // لعدد مرات طلب الخدمة
        })),
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        celebrity: null,
        services: [],
      };
    }
  },

  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath('/'));
      }
    },
    async submitData() {
      const selectedServices = [];

      this.services.forEach(service => {
        if (service.count > 0) {
          for (let i = 0; i < service.count; i++) {
            selectedServices.push({
              ...service,
              count: 1, // كل نسخة تعتبر خدمة منفصلة
              details: '',
              link: '',
              files: [],
              question: '',
              answers: [],
              correctAnswerIndex: null,
            });
          }
        }
      });

      const orderData = {
        celebrity: this.celebrity,
        services: selectedServices,
        totalPrice: this.totalPrice,
      };

      localStorage.setItem('orderData', JSON.stringify(orderData));
      this.isSubmitting = true;
      setTimeout(() => {
        this.$router.push(this.localePath({ path: '/dashboard/celebrities/complete-order' }));
      }, 1000);
    },

    increaseCount(service) {
      service.count++; // زيادة العدد عند الضغط على زر +
    },
    decreaseCount(service) {
      if (service.count > 0) {
        service.count--; // تقليل العدد عند الضغط على زر -
      }
    },
  },

  computed: {
    totalPrice() {
      return this.services.reduce((sum, service) => sum + service.price * service.count, 0);
    },
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
  },

  head() {
    return { title: this.$t(`buttons.RequestAService`) };
  },
};
</script>

<style lang="scss" scoped>
.profile {
  .profile-data {
    width: calc(100% - 120px);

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

html[dir='rtl'] {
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

.request-box {
  .data-contain {
    width: calc(100% - 70px);
  }
}
</style>
