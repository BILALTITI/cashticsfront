<template>
  <div>
    <div
      class="flex items-center content-center gap-4 border-b border-[#E7EDED] mb-6"
    >
      <button @click="goBack()" class="w-[40px] h-[40px] flex mb-3">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </button>
      <CustomHeading :title="$t('buttons.EditService')" class="mb-0" />
    </div>

    <div class="grid lg:grid-cols-12 grid-cols-1 gap-4">
      <div class="lg:col-start-1 lg:col-end-9">
        <p class="lg:text-3xl text-xl font-bold text-semiDark mb-5">
          {{ $t(`inputs.RequestDetails`) }}
        </p>

        <form action="" class="grid lg:grid-cols-2 grid-cols-1 gap-5">
          <formSelect
            id="Platform"
            :label="$t(`inputs.Platform`)"
            :placeholder="$t(`placeholder.select`)"
            :options="platforms"
            errorMessage=""
          />

          <formSelect
            id="ServiceName"
            :label="$t(`inputs.ServiceName`)"
            :placeholder="$t(`placeholder.select`)"
            :options="ServiceName"
            errorMessage=""
          />

          <formSelect
            id="CountryOptional"
            :label="$t(`inputs.CountryOptional`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            errorMessage=""
          />

          <formSelect
            id="AgeRange"
            :label="$t(`inputs.AgeRangeOptional`)"
            :placeholder="$t(`placeholder.select`)"
            :options="AgeRange"
            errorMessage=""
          />

          <inputField
            :placeholder="`25.0`"
            :labelName="$t(`inputs.IWantToPay`)"
            type="number"
            errorMessage=""
            icon="dollar"
          />

          <inputField
            :placeholder="`25.0`"
            :labelName="$t(`inputs.TotalNumberRequired`)"
            type="number"
            errorMessage=""
          />

          <div class="lg:col-start-1 lg:col-end-3 grid grid-cols-1 gap-5">
            <TextArea
              :labelName="$t(`pages.TaskDetails`)"
              :placeholder="$t(`placeholder.WriteHere`)"
              v-model="taskDetails"
              :errorMessage="errors.taskDetails"
            />

            <inputField
              :placeholder="$t(`placeholder.pasteLinkHere`)"
              :labelName="$t(`pages.TaskLink`)"
              type="text"
              v-model="taskLink"
              :errorMessage="errors.taskLink"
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
              v-model="confirmationQuestion"
              :errorMessage="errors.confirmationQuestion"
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
              @click="submitData"
            />
          </div>
        </form>
      </div>

      <div class="lg:col-start-9 lg:col-end-13">
        <div
          class="contain w-full h-fit lg:p-5 p-3 bg-[#E4EDEA] lg:rounded-[20px] rounded-lg mb-5"
        >
          <h1 class="text-primary lg:text-base font-bold mb-2">
            {{ $t(`wallet.ImportantNote`) }}
          </h1>

          <p class="text-primary text-sm font-normal">
            {{ $t(`wallet.NotMessage`) }}
          </p>
        </div>

        <div
          class="contain w-full h-fit lg:p-5 p-3 bg-[#F8FAFA] lg:rounded-[20px] rounded-lg"
        >
          <h1 class="text-semiDark lg:text-base font-bold mb-3">
            {{ $t(`pages.OrderSummary`) }}
          </h1>

          <ul class="list w-full flex flex-col gap-2">
            <li
              class="w-full py-2 border-b border-[#D7DCDC] flex justify-between items-center content-center mb-2"
            >
              <span class="text-gray text-base font-normal">
                {{ $t(`checkOut.ServiceProvider`) }}
              </span>

              <span class="text-dark text-lg font-bold"> Mahmoud ElSaey </span>
            </li>

            <li
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                Facebook Post:
              </span>

              <span class="text-dark text-lg font-normal"> $ 1.21 </span>
            </li>

            <li
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                Youtube View
              </span>

              <span class="text-dark text-lg font-normal"> $ 3.05 </span>
            </li>

            <li
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                {{ $t(`checkOut.CashticsFees`) }}
              </span>

              <span class="text-dark text-lg font-normal"> $ 0.98 </span>
            </li>

            <li
              class="w-full py-2 flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                {{ $t(`profile.totalPrice`) }}
              </span>

              <span class="text-primary text-xl font-bold"> $ 0.98 </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: `dashboard`,
  scrollToTop: true,

  data() {
    return {
      platforms: [
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
      ],
      AgeRange: [
        {
          name: `from 10 to 15`,
        },
        {
          name: `from 10 to 15`,
        },
        {
          name: `from 10 to 15`,
        },
      ],
      countries: [
        {
          name: `mansoura`,
        },
        {
          name: `egypt`,
        },
        {
          name: `alex`,
        },
      ],
      ServiceName: [
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
        {
          name: `facebook`,
        },
      ],
      answers: [],
      newAnswer: "",
      isSubmitting: false,
      taskDetails: "",
      taskLink: "",
      confirmationQuestion: "",
      errors: {},
    };
  },

  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },
    addAnswer() {
      if (this.newAnswer.trim() !== "") {
        this.answers.push(this.newAnswer.trim());
        this.newAnswer = "";
      }
    },
    removeAnswer(index) {
      this.answers.splice(index, 1);
    },

    validateForm() {
      this.errors = {};
      const isArabic = this.$i18n?.locale === 'ar';
      
      if (!this.taskDetails.trim()) {
        this.errors.taskDetails = isArabic ? 'هذا الحقل مطلوب' : 'This field is required';
      }
      
      if (!this.taskLink.trim()) {
        this.errors.taskLink = isArabic ? 'هذا الحقل مطلوب' : 'This field is required';
      }
      
      return Object.keys(this.errors).length === 0;
    },

    async submitData() {
      if (!this.validateForm()) {
        return;
      }

      this.isSubmitting = true;

      setTimeout(() => {
        this.$router.push(
          this.localePath({
            path: "/dashboard/my-requests/checkout",
          })
        );
      }, 1000);
    },
  },

  head() {
    return { title: this.$t("buttons.EditService") };
  },
};
</script>

<style></style>
