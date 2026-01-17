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
        {{ $t(`profile.NotesToServiceProvider`) }}
      </h1>
    </div>

    <div v-if="orderData && orderData.services.length">
      <div
        v-for="(service, index) in orderData.services || []"
        :key="index"
        class="service-data w-full lg:p-5 py-3 px-2 lg:rounded-[20px] rounded-xl box-shadow-shape lg:mb-10 mb-5 last:mb-0"
      >
        <div
          class="request-box w-full flex justify-between items-center content-center gap-2"
        >
          <img
            :src="service.image"
            :alt="$t(`app.title`)"
            loading="lazy"
            class="w-[60px] h-[60px] object-cover rounded-full"
          />

          <div class="data-contain">
            <h2
              class="text-semiDark lg:text-base text-sm font-medium lg:mb-1 mb-1"
            >
              {{ service.name }}
            </h2>

            <span class="text-primary lg:text-xl text-lg font-bold">
              {{ service.price }}
            </span>
          </div>
        </div>

        <h1 class="text-semiDark lg:text-base font-bold lg:my-6 my-3">
          {{ $t(`profile.Details`) }}
        </h1>

        <div class="flex flex-col gap-4">
          <TextArea
            :labelName="$t(`pages.TaskDetails`)"
            :placeholder="$t(`placeholder.WriteHere`)"
            errorMessage=""
            :modelValue="service.details"
            @update:modelValue="(val) => (service.details = val)"
          />

          <inputField
            :placeholder="$t(`placeholder.pasteLinkHere`)"
            :labelName="$t(`pages.TaskLink`)"
            type="url"
            v-model="service.link"
            errorMessage=""
          />

          <!-- رفع الملفات -->
          <label
            for="uploadFile"
            class="cursor-pointer w-fit h-fit relative z-10"
          >
            <input
              id="uploadFile"
              type="file"
              class="w-full h-full absolute top-0 left-0 z-20 opacity-0 cursor-pointer"
              @change="handleFileUpload($event, index)"
              accept="image/*,.mp4,.MP4,.png,.PNG,.jpg,.JPG,.jpeg,.JPEG"
              multiple
            />
            <customButton
              width="lg:w-[130px] w-[120px] opacity-bk small-img"
              :title="$t(`buttons.AttachFile`)"
              img="/img/icons/attach.svg"
              type="button"
            />
          </label>

          <!-- الملفات المرفقة -->
          <div
            v-if="service.files && service.files.length"
            class="lg:mt-4 mt-2 w-full"
          >
            <h1 class="text-semiDark lg:text-base font-bold lg:mb-3 mb-2">
              {{ $t(`buttons.AttachedFiles`) }}
            </h1>
            <div
              v-for="(file, i) in service.files"
              :key="i"
              class="file-upload w-full flex justify-between items-center content-center lg:p-3 py-2 px-1 border-b border-[#D7DCDC] last:border-0"
            >
              <div class="file-contain flex items-center gap-2">
                <img
                  :src="file.preview"
                  class="lg:w-[60px] w-[30px] lg:h-[48px] h-[30px] object-cover rounded-md"
                  v-if="file.isImage"
                />
                <div
                  v-else
                  class="file-none lg:w-[60px] w-[30px] lg:h-[48px] h-[30px] bg-primary bg-opacity-10 flex items-center justify-center rounded-md"
                >
                  <img
                    src="/img/icons/attach.svg"
                    class="lg:w-6 lg:h-6 w-4 h-4 object-contain"
                    loading="lazy"
                    :alt="$t(`app.title`)"
                    style="filter: var(--primary-filter)"
                  />
                </div>
                <p class="file-name lg:text-base text-xs font-normal text-gray">
                  {{ file.name }}
                </p>
              </div>
              <button
                @click.prevent="openModal(index, i)"
                class="w-[36px] h-[36px] flex items-center"
              >
                <img
                  src="/img/icons/delete.svg"
                  class="w-full h-full object-contain"
                />
              </button>
            </div>
          </div>

          <!-- لو الخدمة من النوع video -->
          <div v-if="service.type === 'video'" class="flex flex-col gap-4">
            <div
              class="w-full lg:py-4 py-2 lg:px-6 px-3 bg-[#FBEAE4] lg:rounded-xl rounded-lg text-[#E22900] flex lg:items-center justify-center gap-2 lg:text-base text-[12px] font-normal"
            >
              {{ $t(`modal.videoMessage`) }}
              <img src="/img/forms/check.svg" class="w-6 h-6 object-contain" />
            </div>

            <inputField
              :placeholder="$t(`placeholder.WriteHere`)"
              :labelName="$t(`inputs.ConfirmationQuestion`)"
              type="text"
              v-model="service.question"
              errorMessage=""
            />

            <!-- إدخال الإجابات -->
            <div class="question-answers">
              <label class="text-base font-light mb-2 block">
                {{ $t(`inputs.QuestionAnswers`) }}
              </label>
              <div class="w-full h-[48px] relative z-10">
                <input
                  v-model="service.newAnswer"
                  type="text"
                  :placeholder="$t(`placeholder.WriteHere`)"
                  class="w-full h-full rounded-full ltr:pr-12 ltr:pl-3 rtl:pr-3 rtl:pl-12 text-dark bg-[#FDFFFF] border border-[#D7DCDC]"
                />
                <button
                  @click.prevent="addAnswer(index)"
                  class="w-[40px] h-[40px] absolute top-[4px] ltr:right-1 rtl:left-1 bg-[#E4EDEA] rounded-full flex items-center justify-center"
                >
                  <img
                    src="/img/icons/add.svg"
                    class="w-1/2 h-1/2 object-contain"
                  />
                </button>
              </div>

              <div
                v-for="(answer, ansIndex) in service.answers"
                :key="ansIndex"
                class="flex items-center justify-between border-b border-[#D7DCDC] py-3 px-2"
              >
                <CustomRadio
                  :label="answer"
                  :modelValue="service.selectedAnswer"
                  @update:modelValue="(val) => updateSelectedAnswer(index, val)"
                  :value="answer"
                  :name="`questionAnswer_${index}`"
                />
                <button
                  @click.prevent="removeAnswer(index, ansIndex)"
                  class="w-[36px] h-[36px] flex items-center"
                >
                  <img
                    src="/img/icons/delete.svg"
                    class="w-full h-full object-contain"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- المجموع -->
      <div
        class="total-price w-full lg:mt-6 mt-4 lg:p-5 p-3 border border-[#D7DCDC] rounded-2xl flex items-center justify-between"
      >
        <div class="price-contain">
          <p class="text-gray font-normal text-base mb-[2px]">
            {{ $t(`profile.totalPrice`) }}
          </p>
          <p class="text-primary font-bold text-2xl">$ {{ totalPrice }}</p>
        </div>
        <div class="flex gap-3">
          <customButton
            width="lg:w-[175px] w-[120px] opacity-bk"
            :title="$t(`buttons.back`)"
            @click="clearAllData"
            type="button"
          />
          <customButton
            width="bubble-btn lg:w-[175px] w-[120px]"
            :title="$t(`buttons.GoToCheckout`)"
            :isLoading="isSubmitting"
            @click="submitData"
          />
        </div>
      </div>
    </div>

    <div v-else><NoData /></div>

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
import CustomRadio from "@/components/core/CustomRadio.vue";
import TextArea from "@/components/core/TextArea.vue";
import inputField from "@/components/core/inputField.vue";
import customButton from "@/components/core/customButton.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,
  components: {
    DoneModal,
    NoData,
    CustomRadio,
    TextArea,
    inputField,
    customButton,
  },
  data() {
    return {
      orderData: null,
      modelValue: false,
      fileToDelete: null,
      isSubmitting: false,
      totalPrice: 0,
    };
  },
  mounted() {
    const savedData = localStorage.getItem("orderData");
    if (savedData) {
      this.orderData = JSON.parse(savedData);
      this.totalPrice = this.orderData.totalPrice;

      this.orderData.services.forEach((service) => {
        if (!service.answers) service.answers = [];
        if (!service.selectedAnswer) service.selectedAnswer = null;
        if (!service.newAnswer) service.newAnswer = "";
        if (!service.files) service.files = []; // للعرض فقط
        if (service.selectedAnswer) {
          service.correctAnswerIndex = service.answers.indexOf(
            service.selectedAnswer
          );
        }
      });
    }

    // ← مهم جدًا: إنشاء متغيّر global للـ Files الخام
    if (!window.celebrityOrderRawFiles) {
      window.celebrityOrderRawFiles = (this.orderData?.services || []).map(
        () => []
      );
    }
  },
  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },

    handleFileUpload(event, serviceIndex) {
      const uploadedFiles = Array.from(event.target.files);

      // تأكيد وجود array للعرض
      if (!this.orderData.services[serviceIndex].files) {
        this.orderData.services[serviceIndex].files = [];
      }

      uploadedFiles.forEach((file) => {
        // 1. حفظ الـ File الخام في المتغيّر العالمي
        window.celebrityOrderRawFiles[serviceIndex].push(file);

        // 2. حفظ معلومات العرض فقط في orderData (عشان localStorage)
        const fileInfo = {
          name: file.name,
          size: file.size,
          type: file.type,
          isImage: file.type.startsWith("image/"),
          isVideo: file.type.startsWith("video/"),
          preview: file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : null,
        };

        this.orderData.services[serviceIndex].files.push(fileInfo);
      });

      this.saveToLocalStorage();
    },

    openModal(serviceIndex, fileIndex) {
      this.fileToDelete = {
        serviceIndex,
        fileIndex,
      };
      this.modelValue = true;
    },

    deleteFile() {
      if (this.fileToDelete !== null) {
        const { serviceIndex, fileIndex } = this.fileToDelete;

        window.celebrityOrderRawFiles[serviceIndex].splice(fileIndex, 1);
        this.orderData.services[serviceIndex].files.splice(fileIndex, 1);

        this.saveToLocalStorage();

        this.$toast.success(this.$t(`modal.FileDeletedSuccessfully`), {
          position: "top-right",
          timeout: 3000,
        });

        this.fileToDelete = null;
      }
      this.modelValue = false;
    },

    addAnswer(serviceIndex) {
      const service = this.orderData.services[serviceIndex];
      if (service.newAnswer && service.newAnswer.trim() !== "") {
        service.answers.push(service.newAnswer.trim());
        service.newAnswer = "";
      }
      this.saveToLocalStorage();
    },
    updateSelectedAnswer(serviceIndex, selectedValue) {
      const service = this.orderData.services[serviceIndex];
      service.selectedAnswer = selectedValue;
      service.correctAnswerIndex = service.answers.indexOf(selectedValue);
      this.saveToLocalStorage();
    },
    removeAnswer(serviceIndex, answerIndex) {
      const service = this.orderData.services[serviceIndex];
      service.answers.splice(answerIndex, 1);
      if (
        service.selectedAnswer &&
        !service.answers.includes(service.selectedAnswer)
      ) {
        service.selectedAnswer = null;
      }
      this.saveToLocalStorage();
    },
    saveToLocalStorage() {
      localStorage.setItem("orderData", JSON.stringify(this.orderData));
    },

    clearAllData() {
      // مسح جميع البيانات
      localStorage.removeItem("orderData");
      localStorage.removeItem("selectedService");

      // إعادة تعيين البيانات
      this.orderData = null;
      this.totalPrice = 0;

      this.$toast.success(this.$t(`Data cleared successfully`));

      // العودة للصفحة السابقة
      this.goBack();
    },
    async submitData() {
      this.isSubmitting = true;
      try {
        // Save the current order data to localStorage
        this.saveToLocalStorage();

        // Navigate to checkout page
        this.$router.push(this.localePath("/dashboard/celebrities/checkout"));
      } catch (error) {
        console.error(error);
        this.$toast.error(this.$t(`Something went wrong`));
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.request-box {
  .data-contain {
    width: calc(100% - 70px);
  }
}

.file-upload .file-contain {
  width: calc(100% - 40px);

  .file-name {
    width: calc(100% - 50px);
  }
}
</style>
