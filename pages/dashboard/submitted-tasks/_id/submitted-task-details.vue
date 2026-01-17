<template>
  <div>
    <div
      class="flex items-center content-center justify-between border-b border-[#E7EDED] mb-6"
    >
      <CustomHeading
        image="/img/side-nav/submitted-tasks.svg"
        :title="$t('sideNav.SubmittedAt') + ' ' + taskDetails.created_at"
        class="mb-0"
      />
    </div>

    <div class="grid lg:grid-cols-2 grid-cols-1 gap-5">
      <div
        class="task-details w-full lg:p-5 py-3 px-2 border border-[#E7EDED] lg:rounded-[20px] rounded-xl flex items-start content-start flex-wrap lg:gap-5 gap-2"
      >
        <img
          :src="taskDetails.task.image"
          class="lg:w-[100px] w-[70px] lg:h-[100px] h-[70px] object-contain object-center bg-light border border-primary border-opacity-10 rounded-full"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="data">
          <div
            class="flex justify-between items-center content-center lg:mb-5 mb-[10px]"
          >
            <h1 class="lg:text-base text-sm font-bold text-semiDark">
              {{ taskDetails.task.service_name }}
            </h1>

            <button
              @click="toggleFavorite"
              class="heart-button w-7 h-7 bg-[#E7EDED] rounded-full flex items-center content-center justify-center"
            >
              <img
                :src="
                  isFavorite
                    ? '/img/icons/heart-fill.svg'
                    : '/img/icons/heart-outline.svg'
                "
                class="w-1/2 h-1/2 object-contain"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </button>
          </div>

          <div
            class="progress-container w-full h-[5px] bg-[#E7EDED] relative z-10 rounded-full"
          >
            <div
              class="progress-bar absolute top-0 ltr:left-0 rtl:right-0 h-full bg-primary rounded-full"
              :style="{ width: taskDetails.task.submission_percent + '%' }"
            ></div>
          </div>

          <div
            class="progress-text flex items-center content-center justify-between mt-1"
          >
            <span class="text-gray text-[14px] font-normal">
              {{ $t(`home.TotalNumberRequired`) }}
            </span>

            <strong class="text-dark font-bold lg:text-sm text-xs"
              >{{ taskDetails.task.submission_answers }}/{{
                taskDetails.task.total_number
              }}</strong
            >
          </div>

          <p class="text-gray text-base font-medium lg:my-4 my-2">
            {{ $t(`pages.ServiceRequester`) }}
          </p>

          <div class="flex items-center content-center justify-between">
            <div class="user-data flex items-center content-center gap-1">
              <img
                :src="taskDetails.task.user.avatar"
                class="w-6 h-6 object-cover object-top rounded-full border border-[#E7EDED]"
                loading="lazy"
                :alt="$t(`app.title`)"
              />

              <span class="text-semiDark lg:text-base text-sm font-medium">
                {{ taskDetails.task.user.f_name }}
                {{ taskDetails.task.user.l_name }}
              </span>
            </div>

            <div class="user-data flex items-center content-center gap-1">
              <img
                src="/img/forms/clock.svg"
                class="w-6 h-6 object-contain"
                loading="lazy"
                :alt="$t(`app.title`)"
              />

              <span class="text-semiDark lg:text-base text-xs font-medium">
                {{ taskDetails.task.created_at }}
              </span>
            </div>
          </div>

          <div
            class="data-contain w-full lg:my-5 my-3 lg:py-5 py-3 border-t border-b border-[#E7EDED]"
          >
            <p class="text-gray text-base font-medium lg:mb-3 mb-2">
              {{ $t(`pages.TaskDetails`) }}
            </p>

            <p class="text-dark lg:text-2xl text-base font-normal">
              {{ taskDetails.task.task_details }}
            </p>

            <p class="text-gray text-base font-medium lg:my-3 my-2">
              {{ $t(`pages.TaskLink`) }}
            </p>

            <a
              :href="taskDetails.task.task_link"
              target="_blank"
              class="badge lg:pb-2 py-1 lg:px-5 px-3 w-fit block bg-primary rounded-lg lg:text-sm text-[10px] font-normal text-light"
            >
              {{ taskDetails.task.task_link }}
            </a>

            <ul
              class="badge flex items-center content-center gap-3 flex-wrap lg:mt-4 mt-3"
            >
              <li
                class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
              >
                {{ taskDetails.task.social.name }}
              </li>

              <li
                class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
              >
                {{ taskDetails.task.country }}
              </li>

              <li
                class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
              >
                {{ taskDetails.task.min_age }}
                {{ $i18n.locale === `ar` ? `الي` : `to` }}
                {{ taskDetails.task.max_age }}
                {{ $i18n.locale === `ar` ? `سنة` : `years old` }}
              </li>
            </ul>
          </div>

          <!-- Earning Details Section -->
          <div class="w-full p-4 bg-[#F8FAFA] rounded-xl lg:mb-7 mb-4">
            <h3 class="text-semiDark text-base font-bold mb-3">
              {{ $i18n.locale === 'ar' ? 'تفاصيل الأرباح' : 'Earning Details' }}
            </h3>
            <div class="flex flex-col gap-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray">{{ $i18n.locale === 'ar' ? 'المبلغ للمهمة' : 'Task Amount' }}</span>
                <span class="text-dark font-medium">${{ parseFloat(taskDetails.task.amount_per_person).toFixed(3) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray">
                  {{ $t(`checkOut.CashticsFees`) }}
                  <span class="text-xs">({{ commissionPercentage.toFixed(0) }}%)</span>
                </span>
                <span class="text-gray font-medium">${{ commissionAmount.toFixed(3) }}</span>
              </div>
              <div class="flex justify-between text-base font-bold border-t border-[#E7EDED] pt-2 mt-1">
                <span class="text-semiDark">{{ $t(`tables.Earning`) }}</span>
                <span class="text-primary">${{ parseFloat(taskDetails.task.earning_amount).toFixed(3) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="task-details w-full lg:p-5 py-3 px-2 border border-[#E7EDED] lg:rounded-[20px] rounded-xl"
      >
        <img
          v-if="taskDetails.submittedTask_img"
          :src="taskDetails.submittedTask_img"
          class="w-full lg:h-[400px] h-[150px] object-cover object-top rounded-xl border border-primary border-opacity-10"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="data mt-4">
          <p
            class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-xl lg:text-base text-sm text-primary font-medium"
          >
            {{ taskDetails.status }}
          </p>

          <span v-if="taskDetails.user_answer" class="text-gray text-base font-normal block my-4">
            {{ $t(`inputs.QuestionAnswers`) }}
          </span>

          <p v-if="taskDetails.user_answer" class="text-dark lg:text-2xl text-base font-normal">
            {{ taskDetails.user_answer }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DoneModal from "@/components/core/DoneModal.vue";
import UploadImage from "@/components/core/UploadImage.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    DoneModal,
    UploadImage,
  },

  data() {
    return {
      current: `350`,
      total: `1000`,
      title: `Facebook Like`,
      isFavorite: false,
      modelValue: false,
      imageFile: null,
      agreeTermsConditions: false,
      selectedAnswer: null,
    };
  },

  mounted() {
    // تهيئة isFavorite من taskDetails
    if (this.taskDetails && this.taskDetails.is_favorite !== undefined) {
      this.isFavorite = this.taskDetails.is_favorite;
    }
  },

  async asyncData({ params, $axios }) {
    try {
      const id = params.id; //
      const res = await $axios.$get(`/submittedTask-details/${id}`);
      return { taskDetails: res.data || null };
    } catch (error) {
      console.error("Error fetching celebrity:", error);
      return { celebrity: null };
    }
  },

  methods: {
    async toggleFavorite() {
      try {
        this.isFavorite = !this.isFavorite;
        const id = this.taskId;
        // تحديث taskDetails.is_favorite أيضاً للحفاظ على التزامن
        if (this.taskDetails) {
          this.taskDetails.is_favorite = this.isFavorite;
        }

        const response = await this.$axios.post(`/wishList-toggle/${id}`, {
          favorite: this.isFavorite,
        });

        // عرض الرسالة من API إذا وجدت
        if (response.data && response.data.message) {
          this.$toast.success(response.data.message);
        } else {
          // رسالة افتراضية إذا لم توجد رسالة من API
          this.$toast.success(
            this.isFavorite
              ? this.$t(`buttons.addToWishList`)
              : this.$t(`buttons.removeFormWishList`)
          );
        }
      } catch (error) {
        console.error("Error updating favorite:", error);
        
        // عرض رسالة الخطأ من API إذا وجدت
        if (error.response && error.response.data && error.response.data.message) {
          this.$toast.error(error.response.data.message);
        } else {
          this.$toast.error("حدث خطأ، حاول مرة أخرى!");
        }
        
        // إعادة الحالة إلى ما كانت عليه في حالة الخطأ
        this.isFavorite = !this.isFavorite;
        if (this.taskDetails) {
          this.taskDetails.is_favorite = this.isFavorite;
        }
      }
    },
    async submitTask() {
      if (!this.agreeTermsConditions) {
        this.$toast.error(this.$t("messages.mustAgreeTerms")); // ✅ رسالة خطأ
        return;
      }

      this.isLoading = true;
      const formData = new FormData();

      if (this.selectedAnswer) {
        formData.append("answer_id", this.selectedAnswer.id);
      }

      if (this.imageFile) {
        formData.append("submittedTask_img", this.imageFile);
      }

      try {
        const response = await this.$axios.$post(
          `/submit-task/${this.taskId}`,
          formData
        );
        if (response.status) {
          this.$toast.success(this.$t("messages.taskSubmitted"));
          this.$emit("close");
        }
        this.$router.push(
          this.localePath({
            path: `/dashboard/available-tasks`,
          })
        );
      } catch (error) {
        this.$toast.error();
      } finally {
        this.isLoading = false;
      }
    },

    handleImageSelection(file) {
      this.imageFile = file;
    },
    openModal() {
      this.modelValue = !this.modelValue;
    },
  },

  computed: {
    answersOptions() {
      return this.taskDetails?.answers &&
        Array.isArray(this.taskDetails.answers)
        ? this.taskDetails.answers.map((a) => ({
            id: a.id,
            name: a.answer,
          }))
        : [];
    },
    taskId() {
      return this.$route.params.id;
    },
    commissionAmount() {
      const amountPerPerson = parseFloat(this.taskDetails?.task?.amount_per_person) || 0;
      const earningAmount = parseFloat(this.taskDetails?.task?.earning_amount) || 0;
      return amountPerPerson - earningAmount;
    },
    commissionPercentage() {
      const amountPerPerson = parseFloat(this.taskDetails?.task?.amount_per_person) || 0;
      if (amountPerPerson === 0) return 0;
      return (this.commissionAmount / amountPerPerson) * 100;
    },
  },

  head() {
    return { title: this.$t(`sideNav.TasksDetails`) };
  },
};
</script>

<style lang="scss">
.task-details {
  .data {
    width: 100%;

    @media (min-width: 992px) {
      width: calc(100% - 120px);
    }
  }
}
</style>
