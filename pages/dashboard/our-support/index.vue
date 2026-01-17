<template>
  <div>
    <div
      class="contact-data flex flex-col sm:flex-row items-center content-center p-4 sm:p-5 bg-[#F8FAFA] lg:rounded-[100px] gap-4 rounded-xl lg:mb-10 mb-5"
    >
      <img
        src="/img/contact-us.svg"
        class="w-20 h-20 sm:w-24 sm:h-24 lg:w-[120px] lg:h-[120px] rounded-full object-cover object-center flex-shrink-0"
        loading="lazy"
        :alt="$t(`app.title`)"
      />

      <div class="contact-info w-full">
        <h2 class="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4">
          {{ $t(`sideNav.CashticsTechnicalSupport`) }}
        </h2>

        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-7">
          <a
            v-if="siteSettings && siteSettings.contact_email"
            :href="`mailto:${siteSettings.contact_email}`"
            target="_blank"
            class="flex items-center justify-center sm:justify-start content-center gap-2 p-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            <img
              src="/img/icons/sms.svg"
              class="w-5 h-5 sm:w-6 sm:h-6 object-contain flex-shrink-0"
              loading="lazy"
              :alt="$t(`app.title`)"
            />

            <p class="font-bold text-primary text-sm sm:text-base lg:text-xl break-all">
              {{ siteSettings.contact_email }}
            </p>
          </a>

          <a
            v-if="siteSettings && siteSettings.contact_phone"
            :href="`tel:${siteSettings.contact_phone}`"
            target="_blank"
            class="flex items-center justify-center sm:justify-start content-center gap-2 p-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            <img
              src="/img/icons/call.svg"
              class="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0"
              loading="lazy"
              :alt="$t(`app.title`)"
            />

            <p class="font-bold text-primary text-sm sm:text-base lg:text-xl">
              {{ siteSettings.contact_phone }}
            </p>
          </a>
        </div>
      </div>
    </div>

    <div
      class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2"
    >
      <div class="data">
        <CustomHeading
          image="/img/side-nav/ticket.svg"
          :title="$t(`sideNav.MyTickets`)"
          class="mb-0"
          style="margin-bottom: 0px"
        />

        <ul
          class="status-list flex flex-wrap items-center content-center gap-3 sm:gap-4 lg:gap-6 mt-4"
        >
          <li
            v-for="(status, index) in statuses"
            :key="index"
            class="status-item flex items-center content-center gap-2"
          >
            <div
              class="dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full flex-shrink-0"
              :style="{ backgroundColor: getBorderColor(status.value) }"
            ></div>

            <!-- النص -->
            <span
              class="text-sm sm:text-base font-normal whitespace-nowrap"
              :style="{ color: getBorderColor(status.value) }"
              >{{ status.label }}</span
            >
          </li>
        </ul>
      </div>

      <nuxt-link
        class="w-full lg:w-[230px] sm:w-[160px]"
        :to="
          localePath({
            path: `/dashboard/our-support/actions`,
          })
        "
      >
        <customButton
          width="w-full"
          img="/img/icons/add.svg"
          :title="$t(`buttons.OpenNewTicket`)"
        />
      </nuxt-link>
    </div>

    <div v-if="isLoading">
      <CustomLoader />
    </div>

    <div v-else>
      <div v-if="tickets.length > 0">
        <div
          v-for="ticket in tickets"
          :key="ticket.id"
          class="tickets-contain w-full lg:p-4 p-3 ltr:border-l-4 rtl:border-r-4 border-solid bg-[#F8FAFA] rounded-xl relative z-10 mb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center content-center gap-3 sm:gap-4"
          :style="{ borderColor: getBorderColor(ticket.status) }"
        >
          <div class="data flex-1 min-w-0">
            <h2 class="text-lg sm:text-xl lg:text-2xl text-dark font-bold mb-2 sm:mb-4 break-words">
              {{ ticket.title }}
            </h2>

            <p class="text-gray text-sm sm:text-base font-normal break-words">
              {{ ticket.last_message?.message }}
            </p>
          </div>

          <nuxt-link
            class="w-full lg:w-[180px] sm:w-[160px] flex-shrink-0"
            :to="
              localePath({
                path: `/dashboard/our-support/${ticket.id}/details`,
              })
            "
            :class="{
              'pointer-events-none cursor-not-allowed opacity-50': isButtonDisabled(ticket.status),
            }"
          >
            <customButton
              width="w-full opacity-bk"
              img="/img/icons/arrow.svg"
              :title="$t(`buttons.continue`)"
              :disabled="isButtonDisabled(ticket.status)"
            />
          </nuxt-link>
        </div>
      </div>

      <div v-else>
        <NoData />
      </div>
    </div>

    <div
      class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2 lg:mt-10 mt-5"
    >
      <CustomHeading
        image="/img/side-nav/question.svg"
        :title="$t(`sideNav.FrequentlyAskedQuestions`)"
        class="mb-0"
        style="margin-bottom: 0px"
      />
    </div>

    <div v-if="isFaqLoading">
      <CustomLoader />
    </div>

    <div v-else-if="faqs.length > 0">
      <Accordion :items="faqs" />
    </div>

    <div v-else>
      <NoData />
    </div>
  </div>
</template>

<script>
import Accordion from '@/components/core/Accordion.vue';
import NoData from '@/components/core/NoData.vue';

export default {
  layout: `dashboard`,
  scrollToTop: true,
  components: {
    NoData,
    Accordion,
  },
  data() {
    return {
      siteSettings: null,
      isLoading: false,
      isFaqLoading: false,
      tickets: [],
      faqs: [],
      statuses: [
        { value: 'processing', label: this.$t('statuses.processing') },
        { value: 'answered', label: this.$t('statuses.answered') },
        { value: 'closed', label: this.$t('statuses.closed') },
      ],
    };
  },
  async mounted() {
    try {
      this.isLoading = true;
      this.isFaqLoading = true;
      const settingsResponse = await this.$axios.$get('/site-settings');
      if (settingsResponse.status && settingsResponse.data) {
        this.siteSettings = settingsResponse.data;
      }

      // جلب التذاكر
      const ticketsResponse = await this.$axios.$get('/tickets');
      if (ticketsResponse.status && ticketsResponse.data) {
        this.tickets = ticketsResponse.data;
      }

      const faqsResponse = await this.$axios.$get('/faqs');
      if (faqsResponse.status && Array.isArray(faqsResponse.data)) {
        this.faqs = faqsResponse.data.map(faq => ({
          question: faq.question,
          answer: faq.answer,
        }));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.isLoading = false;
      this.isFaqLoading = false;
    }
  },
  methods: {
    getBorderColor(status) {
      const normalizedStatus = status.toLowerCase();
      if (['closed', 'مغلق'].includes(normalizedStatus)) {
        return '#007AFF';
      } else if (['processing', 'قيد المعالجة'].includes(normalizedStatus)) {
        return '#34C759';
      } else if (['answered', 'تم الرد'].includes(normalizedStatus)) {
        return '#FFB000';
      } else {
        return '#E7EDED';
      }
    },
    isButtonDisabled(status) {
      const normalizedStatus = status.toLowerCase();
      return ['closed', 'مغلق'].includes(normalizedStatus);
    },
  },

  head() {
    return { title: this.$t(`sideNav.OurSupport`) };
  },
};
</script>
