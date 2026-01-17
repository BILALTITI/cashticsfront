<template>
  <div>
    <div
      class="flex items-center content-center justify-between border-b border-[#E7EDED] mb-6"
    >
      <CustomHeading
        image="/img/side-nav/submitted-tasks.svg"
        :title="$t(`sideNav.TasksDetails`)"
        class="mb-0"
      />
    </div>

    <div
      class="task-details w-full lg:p-5 py-3 px-2 border border-[#E7EDED] lg:rounded-[20px] rounded-xl flex items-start content-start flex-wrap lg:gap-5 gap-2"
    >
      <img
        :src="taskDetails.image"
        class="lg:w-[100px] w-[70px] lg:h-[100px] h-[70px] object-cover object-top rounded-full"
        loading="lazy"
        :alt="$t(`app.title`)"
      />

      <div class="data">
        <div
          class="flex justify-between items-center content-center lg:mb-5 mb-[10px]"
        >
          <h1 class="lg:text-base text-sm font-bold text-semiDark">
            {{ taskDetails.service_name }}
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
            :style="{ width: taskDetails.submission_percent + '%' }"
          ></div>
        </div>

        <div
          class="progress-text flex items-center content-center justify-between mt-1"
        >
          <span class="text-gray text-[14px] font-normal">
            {{ $t(`home.TotalNumberRequired`) }}
          </span>

          <strong class="text-dark font-bold lg:text-sm text-xs"
            >{{ taskDetails.submission_answers }}/{{
              taskDetails.total_number
            }}</strong
          >
        </div>

        <p class="text-gray text-base font-medium lg:my-4 my-2">
          {{ $t(`pages.ServiceRequester`) }}
        </p>

        <div class="flex items-center content-center justify-between">
          <div class="user-data flex items-center content-center gap-1">
            <img
              :src="taskDetails.user.avatar"
              class="w-6 h-6 object-cover object-top rounded-full border border-[#E7EDED]"
              loading="lazy"
              :alt="$t(`app.title`)"
            />

            <span class="text-semiDark lg:text-base text-sm font-medium">
              {{ taskDetails.user.f_name }} {{ taskDetails.user.l_name }}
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
              {{ taskDetails.created_at }}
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
            {{ taskDetails.task_details }}
          </p>

          <p class="text-gray text-base font-medium lg:my-3 my-2">
            {{ $t(`pages.TaskLink`) }}
          </p>

          <a
            :href="taskDetails.task_link"
            target="_blank"
            @click="handleLinkClick"
            class="badge lg:pb-2 py-1 lg:px-5 px-3 w-fit block bg-primary rounded-lg lg:text-2xl text-[10px] font-normal text-light"
          >
            {{ taskDetails.task_link }}
          </a>

          <ul
            class="badge flex items-center content-center gap-3 flex-wrap lg:mt-4 mt-3"
          >
            <li
              v-if="taskDetails.social.name"
              class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
            >
              {{ taskDetails.social.name }}
            </li>

            <li
              v-if="taskDetails.country"
              class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
            >
              {{ taskDetails.country }}
            </li>

            <li
              v-if="taskDetails.min_age && taskDetails.max_age"
              class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
            >
              {{ taskDetails.min_age }}
              {{ $i18n.locale === `ar` ? `الي` : `to` }}
              {{ taskDetails.max_age }}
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
              <span class="text-dark font-medium">${{ parseFloat(taskDetails.amount_per_person).toFixed(3) }}</span>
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
              <span class="text-primary">${{ parseFloat(taskDetails.earning_amount).toFixed(3) }}</span>
            </div>
          </div>
        </div>

        <customButton
          width="bubble-btn w-[174px]"
          :title="$t(`buttons.SubmitTask`)"
          @click="openSubmitModal"
        />
      </div>
    </div>

    <DoneModal
      :modelValue="modelValue"
      width="lg:w-[600px] w-full lg:py-5 lg:px-5"
    >
      <div
        class="flex-data flex justify-between items-center content-center gap-2 pb-3 border-b border-[#E7EDED] mb-5"
      >
        <h1 class="text-dark lg:text-xl text-base font-bold">
          {{ $t(`buttons.SubmitTask`) }}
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

      <form @submit.prevent="submitTask">
        <UploadImage
          v-if="taskDetails.type !== 'video'"
          :name="$t(`inputs.UploadConfirmationImage`)"
          @file-selected="handleImageSelection"
        />

        <!--youtube case only-->
        <p v-if="taskDetails.type == 'video'" class="text-gray text-base font-medium mb-3">
          {{ $t(`inputs.AnswerTheFollowingQuestion`) }}
        </p>

        <p
          v-if="answersOptions.length"
          class="text-dark text-xl font-medium mb-5"
        >
          {{ taskDetails.question }}
        </p>

        <formSelect
          v-if="answersOptions.length"
          id="YourAnswer"
          class="mb-3"
          :label="$t(`inputs.YourAnswer`)"
          :placeholder="$t(`placeholder.select`)"
          :options="answersOptions"
          v-model="selectedAnswer"
          errorMessage=""
        />

        <div class="message w-full lg:p-5 py-3 px-2 bg-[#F8FAFA] rounded-2xl">
          <span class="text-dark font-normal text-sm">
            {{ $t(`doneMessage.uploadTask`) }}
          </span>

          <CustomCheckbox
            class="lg:mt-5 mt-3"
            :label="$t(`inputs.agreeTo`)"
            v-model="agreeTermsConditions"
          >
            <nuxt-link
              :to="localePath({ path: '/' })"
              class="text-primary text-base font-bold"
            >
              {{ $t(`pages.TermsConditions`) }}
            </nuxt-link>
          </CustomCheckbox>
        </div>

        <customButton
          width="bubble-btn w-[250px] mt-4 ltr:ml-auto"
          :title="
            $t(`buttons.SubmitNowAndEarn`) + `$${taskDetails.earning_amount}`
          "
          type="submit"
          :isLoading="isLoading"
          :disabled="isLoading"
        />
      </form>
    </DoneModal>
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
      startTime: null,
      endTime: null,
      press_link: false,
      isLoading: false,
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
      const res = await $axios.$get(`/task-details/${id}`);
      return { taskDetails: res.data || null };
    } catch (error) {
      console.error("Error fetching celebrity:", error);
      return { celebrity: null };
    }
  },

  methods: {
    // ✅ حفظ الوقت عند الضغط على الرابط
    handleLinkClick() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");

      this.startTime = `${hours}:${minutes}:${seconds}`;
      this.press_link = true;

      console.log("Link clicked - startTime:", this.startTime);
    },

    // ✅ الحصول على الوقت الحالي بصيغة HH:MM:SS
    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");

      return `${hours}:${minutes}:${seconds}`;
    },

    async toggleFavorite() {
      try {
        const id = this.taskId;
        this.isFavorite = !this.isFavorite;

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
        if (
          error.response &&
          error.response.data &&
          error.response.data.message
        ) {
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
        this.$toast.error(this.$t("messages.mustAgreeTerms"));
        return;
      }

      // التحقق من الحقول الإجبارية
      if (!this.imageFile) {
        this.$toast.error(
          this.$t("errors.UploadImage") || "يرجى رفع صورة التأكيد"
        );
        return;
      }

      if (!this.press_link) {
        this.$toast.error("يرجى الضغط على رابط المهمة أولاً");
        return;
      }

      if (!this.startTime) {
        this.$toast.error("حدث خطأ في تتبع الوقت");
        return;
      }

      // حفظ الوقت الحالي كـ endTime
      this.endTime = this.getCurrentTime();

      this.isLoading = true;
      const formData = new FormData();

      // answer_id (اختياري - فقط للفيديو)
      if (this.selectedAnswer && this.taskDetails.type === "video") {
        formData.append("answer_id", this.selectedAnswer.id);
      }

      // submittedTask_img (إجباري)
      formData.append("submittedTask_img", this.imageFile);

      // press_link (إجباري)
      formData.append("press_link", this.press_link ? "1" : "0");

      // startTime (إجباري)
      formData.append("startTime", this.startTime);

      // endTime (إجباري)
      formData.append("endTime", this.endTime);

      console.log("Submitting task with data:", {
        answer_id: this.selectedAnswer?.id,
        press_link: this.press_link,
        startTime: this.startTime,
        endTime: this.endTime,
        hasImage: !!this.imageFile,
      });

      try {
        const response = await this.$axios.$post(
          `/submit-task/${this.taskId}`,
          formData
        );

        if (response.status) {
          // عرض رسالة النجاح من API إذا وجدت
          const successMessage =
            response.message ||
            response.data?.message ||
            this.$t("messages.taskSubmitted");
          this.$toast.success(successMessage);
          this.$emit("close");

          this.$router.push(
            this.localePath({
              path: `/dashboard/available-tasks`,
            })
          );
        } else {
          // عرض رسالة الفشل من API
          // دعم errors كـ string أو object
          let errorMessage = "";

          if (response.errors) {
            // إذا كانت errors string
            if (typeof response.errors === "string") {
              errorMessage = response.errors;
            }
            // إذا كانت errors object
            else if (typeof response.errors === "object") {
              // إذا كانت array
              if (Array.isArray(response.errors)) {
                errorMessage = response.errors[0] || "";
              }
              // إذا كانت object عادي
              else {
                const firstError = Object.values(response.errors)[0];
                errorMessage = Array.isArray(firstError)
                  ? firstError[0]
                  : firstError;
              }
            }
          }

          // إذا لم توجد errors، استخدم message
          if (!errorMessage) {
            errorMessage =
              response.message ||
              response.data?.message ||
              "حدث خطأ أثناء إرسال المهمة";
          }

          this.$toast.error(errorMessage);
        }
      } catch (error) {
        console.error("Error submitting task:", error);

        // عرض رسالة الخطأ من API إذا وجدت
        let errorMessage = "";

        if (error.response?.data) {
          const errorData = error.response.data;

          // دعم errors كـ string أو object
          if (errorData.errors) {
            if (typeof errorData.errors === "string") {
              errorMessage = errorData.errors;
            } else if (typeof errorData.errors === "object") {
              if (Array.isArray(errorData.errors)) {
                errorMessage = errorData.errors[0] || "";
              } else {
                const firstError = Object.values(errorData.errors)[0];
                errorMessage = Array.isArray(firstError)
                  ? firstError[0]
                  : firstError;
              }
            }
          }

          // إذا لم توجد errors، استخدم message
          if (!errorMessage) {
            errorMessage =
              errorData.message ||
              error.message ||
              "حدث خطأ أثناء إرسال المهمة، حاول مرة أخرى!";
          }
        } else {
          errorMessage =
            error.message || "حدث خطأ أثناء إرسال المهمة، حاول مرة أخرى!";
        }

        this.$toast.error(errorMessage);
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
    openSubmitModal() {
      // Reset form state when opening the modal
      this.isLoading = false;
      this.imageFile = null;
      this.agreeTermsConditions = false;
      this.selectedAnswer = null;
      this.modelValue = true;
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
      const amountPerPerson = parseFloat(this.taskDetails?.amount_per_person) || 0;
      const earningAmount = parseFloat(this.taskDetails?.earning_amount) || 0;
      return amountPerPerson - earningAmount;
    },
    commissionPercentage() {
      const amountPerPerson = parseFloat(this.taskDetails?.amount_per_person) || 0;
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
