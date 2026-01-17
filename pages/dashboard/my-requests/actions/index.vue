<template>
  <div>
    <div class="flex items-center content-center gap-4 border-b border-[#E7EDED] mb-6">
      <button @click="goBack()" class="w-[40px] h-[40px] flex mb-3">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>
      <CustomHeading :title="$t('buttons.RequestAService')" class="mb-0" />
    </div>

    <div class="grid lg:grid-cols-12 grid-cols-1 gap-4">
      <div class="lg:col-start-1 lg:col-end-9">
        <p class="lg:text-3xl text-xl font-bold text-semiDark mb-5">
          {{ $t(`inputs.RequestDetails`) }}
        </p>

        <form @submit.prevent="submitData" class="grid lg:grid-cols-2 grid-cols-1 gap-5">
          <formSelect
            id="Platform"
            :label="$t(`inputs.Platform`)"
            :placeholder="$t(`placeholder.select`)"
            :options="platforms"
            v-model="selectedPlatform"
            :errorMessage="errors.social_id ? errors.social_id[0] : ''"
          />

          <formSelect
            id="ServiceName"
            :label="$t(`inputs.ServiceName`)"
            :placeholder="$t(`placeholder.select`)"
            :options="ServiceName"
            v-model="selectedServiceName"
            optionLabel="name"
            optionValue="id"
            :errorMessage="errors.service_name_id ? errors.service_name_id[0] : ''"
          />

          <formSelect
            id="CountryOptional"
            :label="$t(`inputs.CountryOptional`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            v-model="selectedCountry"
            optionLabel="name"
            optionValue="id"
            :errorMessage="errors.country_id ? errors.country_id[0] : ''"
          />

          <formSelect
            id="AgeRange"
            :label="$t(`inputs.AgeRangeOptional`)"
            :placeholder="$t(`placeholder.select`)"
            :options="AgeRange"
            v-model="selectedAgeRange"
            optionLabel="name"
            optionValue="id"
            :errorMessage="errors.ageRange_id ? errors.ageRange_id[0] : ''"
          />

          <inputField
            :placeholder="`25.0`"
            :labelName="$t(`inputs.IWantToPay`)"
            type="number"
            :errorMessage="errors.total_amount ? errors.total_amount[0] : ''"
            v-model="payAmount"
            icon="dollar"
          />

          <inputField
            :placeholder="`25.0`"
            :labelName="$t(`inputs.TotalNumberRequired`)"
            v-model="totalNumber"
            type="number"
            :errorMessage="errors.total_number ? errors.total_number[0] : ''"
          />

          <div class="lg:col-start-1 lg:col-end-3 grid grid-cols-1 gap-5">
            <TextArea
              :labelName="$t(`pages.TaskDetails`)"
              :placeholder="$t(`placeholder.WriteHere`)"
              :modelValue="task_details"
              @update:modelValue="val => (task_details = val)"
              :errorMessage="errors.task_details ? errors.task_details[0] : ''"
            />

            <inputField
              :placeholder="$t(`placeholder.pasteLinkHere`)"
              :labelName="$t(`pages.TaskLink`)"
              v-model="taskLink"
              type="url"
              :errorMessage="errors.task_link ? errors.task_link[0] : ''"
            />

            <div
              class="w-full lg:py-4 py-2 lg:px-6 px-3 bg-[#FBEAE4] lg:rounded-xl rounded-lg text-[#E22900] flex lg:items-center lg:content-center items-start content-start justify-center gap-2 lg:text-base text-[12px] font-normal"
            >
              {{ $t(`modal.videoMessage`) }}
            </div>

            <inputField
              :placeholder="$t(`placeholder.WriteHere`)"
              :labelName="$t(`inputs.ConfirmationQuestion`)"
              type="text"
              v-model="question"
              :errorMessage="errors.question ? errors.question[0] : ''"
            />

            <div class="question-answers">
              <label
                class="text-base font-light mb-2 block"
                :class="{ 'text-red-500': errorMessage }"
              >
                {{ $t(`inputs.QuestionAnswers`) }}
              </label>

              <!-- حقل الإدخال لإضافة إجابة جديدة -->
              <div class="w-full h-[48px] relative z-10">
                <input
                  v-model="newAnswer"
                  type="text"
                  :placeholder="$t(`placeholder.WriteHere`)"
                  class="w-full h-full rounded-full ltr:pr-12 ltr:pl-3 rtl:pr-3 rtl:pl-12 text-dark font-normal placeholder:text-gray placeholder:text-base placeholder:font-normal bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6]"
                  :class="{ 'border-red-500': errorMessage }"
                  @keydown.enter.prevent="addAnswer"
                />

                <button
                  @click.prevent="addAnswer"
                  class="w-[40px] h-[40px] absolute top-[4px] ltr:right-1 rtl:left-1 z-10 bg-[#E4EDEA] rounded-full flex items-center content-center justify-center"
                >
                  <img
                    src="/img/icons/add.svg"
                    class="w-1/2 h-1/2 object-contain"
                    style="filter: var(--primary-filter)"
                    loading="lazy"
                    :alt="$t(`app.title`)"
                  />
                </button>
              </div>

              <!-- قائمة الإجابات -->
              <div
                v-for="(answer, index) in answers"
                :key="index"
                class="flex items-center justify-between border-b border-[#D7DCDC] py-3 px-2"
              >
                <CustomRadio
                  :label="answer"
                  :modelValue="selectedAnswer"
                  @update:modelValue="selectedAnswer = $event"
                  :value="answer"
                  name="questionAnswer"
                />

                <button
                  @click.prevent="removeAnswer(index)"
                  class="w-[36px] h-[36px] flex items-center"
                >
                  <img
                    src="/img/icons/delete.svg"
                    class="w-full h-full object-contain"
                    loading="lazy"
                    :alt="$t(`app.title`)"
                  />
                </button>
              </div>
            </div>
          </div>

          <div
            class="lg:col-start-1 lg:col-end-3 w-full pt-6 border-t border-[#E7EDED] flex justify-end"
          >
            <customButton
              width="bubble-btn lg:w-[175px] w-[120px]"
              :title="$t(`buttons.GoToCheckout`)"
              :isLoading="isSubmitting"
              :disabled="!isValidatedForm"
              type="submit"
              @click="submitData"
            />
          </div>
        </form>
      </div>

      <!-- <div class="lg:col-start-9 lg:col-end-13">
        <div class="contain w-full h-fit lg:p-5 p-3 bg-[#E4EDEA] lg:rounded-[20px] rounded-lg mb-5">
          <h1 class="text-primary lg:text-base font-bold mb-2">
            {{ $t(`wallet.ImportantNote`) }}
          </h1>

          <p class="text-primary text-sm font-normal">
            {{ $t(`wallet.NotMessage`) }}
          </p>
        </div>

        <div class="contain w-full h-fit lg:p-5 p-3 bg-[#F8FAFA] lg:rounded-[20px] rounded-lg">
          <h1 class="text-semiDark lg:text-base font-bold mb-3">
            {{ $t(`pages.OrderSummary`) }}
          </h1>

          <ul class="list w-full flex flex-col gap-2">
            <li
              v-if="selectedServiceName"
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                {{ selectedServiceName ? selectedServiceName.name : '' }}
              </span>

              <span class="text-dark text-lg font-normal">
                $ {{ payAmount ? parseFloat(payAmount) : '0.00' }}
              </span>
            </li>

            <li
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                {{ $t(`checkOut.CashticsFees`) }}
              </span>

              <span class="text-dark text-lg font-normal">
                %
                {{ commissionPercentage }}
              </span>
            </li>

            <li class="w-full py-2 flex justify-between items-center content-center">
              <span class="text-gray text-base font-normal">
                {{ $t(`profile.totalPrice`) }}
              </span>

              <span v-if="payAmount" class="text-primary text-xl font-bold">
                $ {{ commissionPercentage + parseFloat(payAmount) }}
              </span>

              <span v-else class="text-primary text-xl font-bold"> $ 0.00 </span>
            </li>
          </ul>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script>
export default {
  layout: `dashboard`,
  scrollToTop: true,

  data() {
    return {
      commissionPercentage: 0,
      payAmount: '',
      totalNumber: '',
      platforms: [],
      ServiceName: [],
      countries: [],
      AgeRange: [],
      answers: [],
      newAnswer: '',
      selectedAnswer: null,
      isSubmitting: false,
      selectedPlatform: null,
      selectedServiceName: null,
      selectedCountry: null,
      selectedAgeRange: null,
      task_details: '',
      taskLink: '',
      question: '',
      errors: {},
    };
  },

  async mounted() {
    await Promise.all([
      this.getSocials(),
      this.getCountries(),
      this.getAgeRanges(),
      this.getSiteSettings(),
    ]);
    await this.loadFromLocalStorage();
  },

  watch: {
    selectedPlatform(newVal) {
      if (!newVal) {
        this.ServiceName = [];
        this.selectedServiceName = null;
        return;
      }

      const platform = this.platforms.find(p => p.id === newVal.id);
      console.log('Found platform:', platform);
      this.ServiceName = platform
        ? platform.service_names.map(s => ({
            id: s.id,
            name: s.service_name,
          }))
        : [];
      console.log('Service names updated:', this.ServiceName);
      this.selectedServiceName = null; // Reset الاختيار القديم
    },
  },

  methods: {
    async getSiteSettings() {
      try {
        const res = await this.$axios.$get('/site-settings');
        if (res && res.status && res.data.commission_percentage) {
          this.commissionPercentage = parseFloat(res.data.commission_percentage);
        } else {
          this.commissionPercentage = 0; // قيمة افتراضية
        }
      } catch (error) {
        console.error('Error fetching site settings:', error);
        this.commissionPercentage = 0; // fallback
      }
    },

    async loadFromLocalStorage() {
      try {
        const savedData = localStorage.getItem('checkout_data');
        if (savedData) {
          const data = JSON.parse(savedData);

          // Wait a bit for the data to be loaded from APIs
          await this.$nextTick();

          // Set simple fields
          this.payAmount = data.total_amount || '';
          this.totalNumber = data.total_number || '';
          this.task_details = data.task_details || '';
          this.taskLink = data.task_link || '';
          this.question = data.question || '';
          this.answers = data.answer || [];

          // Set selected answer based on correct_answer_index
          if (
            data.correct_answer_index >= 0 &&
            data.answer &&
            data.answer[data.correct_answer_index]
          ) {
            this.selectedAnswer = data.answer[data.correct_answer_index];
          }

          // Set selected platform
          if (data.social_id) {
            this.selectedPlatform = this.platforms.find(p => p.id === data.social_id) || null;
          }

          // Set selected country
          if (data.country_id) {
            this.selectedCountry = this.countries.find(c => c.id === data.country_id) || null;
          }

          // Set selected age range
          if (data.ageRange_id) {
            this.selectedAgeRange = this.AgeRange.find(a => a.id === data.ageRange_id) || null;
          }

          // Set selected service name (after platform is set and service names are loaded)
          if (data.service_name_id && this.selectedPlatform) {
            await this.$nextTick();
            this.selectedServiceName =
              this.ServiceName.find(s => s.id === data.service_name_id) || null;
          }
        }
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
      }
    },

    async getSocials() {
      try {
        const res = await this.$axios.$get('/socials');
        if (res.status) {
          this.platforms = res.data.map(item => ({
            id: item.id,
            name: item.name,
            icon: item.icon,
            service_names: item.service_names,
          }));
        }
      } catch (error) {
        console.error(error);
      }
    },

    async getCountries() {
      try {
        const res = await this.$axios.$get('/countries');
        if (res.status) {
          this.countries = res.data.map(item => ({
            id: item.id,
            name: `${item.emoji} ${item.name}`,
          }));
        }
      } catch (error) {
        console.error(error);
      }
    },

    async getAgeRanges() {
      try {
        const res = await this.$axios.$get('/ageRange');
        if (res.status) {
          this.AgeRange = res.data.map(item => ({
            id: item.id,
            name: `from ${item.min_age} to ${item.max_age}`,
          }));
        }
      } catch (error) {
        console.error(error);
      }
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath('/'));
      }
    },

    addAnswer() {
      if (this.newAnswer.trim() !== '') {
        this.answers.push(this.newAnswer.trim());
        this.newAnswer = '';
      }
    },

    removeAnswer(index) {
      this.answers.splice(index, 1);
    },

    async submitData() {
      const payload = {
        social_id: this.selectedPlatform?.id,
        service_name_id: this.selectedServiceName?.id,
        country_id: this.selectedCountry?.id,
        ageRange_id: this.selectedAgeRange?.id,
        total_number: this.totalNumber,
        total_amount: this.payAmount,
        task_details: this.task_details,
        task_link: this.taskLink,
        question: this.question,
        answer: this.answers,
        correct_answer_index: this.answers.indexOf(this.selectedAnswer),
        payment_method: 'wallet',
      };
      localStorage.setItem('checkout_data', JSON.stringify(payload));
      this.$router.push(this.localePath({ path: '/dashboard/my-requests/checkout' }));
    },
  },

  computed: {
    isValidatedForm() {
      // Check if all required fields are filled
      const hasSelectedPlatform = !!this.selectedPlatform;
      const hasSelectedServiceName = !!this.selectedServiceName;
      const hasPayAmount = this.payAmount && parseFloat(this.payAmount) > 0;
      const hasTotalNumber = this.totalNumber && parseInt(this.totalNumber) > 0;
      const hasTaskDetails = this.task_details && this.task_details.trim() !== '';
      const hasTaskLink = this.taskLink && this.taskLink.trim() !== '';
      const hasQuestion = this.question && this.question.trim() !== '';
      const hasAnswers = this.answers.length > 0;
      const hasSelectedAnswer = !!this.selectedAnswer;

      return (
        hasSelectedPlatform &&
        hasSelectedServiceName &&
        hasPayAmount &&
        hasTotalNumber &&
        hasTaskDetails &&
        hasTaskLink
      );
    },
    calculatedCommission() {
      const amount = parseFloat(this.payAmount);
      if (isNaN(amount)) return 0;
      return parseFloat(((amount * this.commissionPercentage) / 100).toFixed(2));
    },

    totalPrice() {
      const amount = parseFloat(this.payAmount);
      const commission = this.calculatedCommission;
      if (isNaN(amount) || isNaN(commission)) return 0;
      return (amount + commission).toFixed(2);
    },
  },
  head() {
    return { title: this.$t('buttons.RequestAService') };
  },
};
</script>

<style></style>
