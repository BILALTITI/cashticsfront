<template>
  <div>
    <div
      class="flex items-center content-center gap-4 justify-between lg:mb-8 mb-5 pb-5 border-b border-[#E7EDED]"
    >
      <div class="flex items-center content-center gap-4">
        <button @click="goBack()" class="w-[40px] h-[40px] flex">
          <img
            src="/img/icons/back.svg"
            class="w-full h-full object-contain block rtl:-scale-x-100"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </button>

        <h1 class="lg:text-3xl text-xl font-bold text-semiDark -mt-1">
          {{ $t(`sideNav.OrderDetails`) }}
        </h1>
      </div>

      <div
        v-if="status && statusStyle[status]"
        :style="{ backgroundColor: statusStyle[status].bg }"
        class="flex items-center content-center justify-center gap-1 py-[4px] px-[6px] rounded-full w-fit min-w-[100px]"
      >
        <span
          :style="{ color: statusStyle[status].color }"
          class="text-base font-medium"
        >
          {{ statusStyle[status][$i18n.locale] }}
        </span>
      </div>
    </div>

    <div
      class="data w-full lg:p-5 py-3 px-2 border border-[#E7EDED] rounded-[20px] lg:mb-7 mb-5"
    >
      <div
        class="user-data w-full flex flex-col gap-4 border-b border-[#E7EDED] pb-3 mb-3"
      >
        <span class="text-gray text-base font-normal">
          {{ $t(`tables.ClientName`) }}
        </span>

        <div class="flex items-center content-center gap-2">
          <!-- <img
            src="/img/user.png"
            class="w-6 h-6 object-cover rounded-full"
            loading="lazy"
            :alt="$t(`app.title`)"
          /> -->

          <span class="text-dark text-base font-medium">
            {{ orderDetails?.client_name || "" }}
          </span>
        </div>
      </div>

      <div
        class="w-full flex flex-col gap-4 border-b border-[#E7EDED] pb-3 mb-3"
      >
        <span class="text-gray text-base font-normal">
          {{ $t(`tables.Service`) }}
        </span>

        <div
          class="request-box w-full p-2 rounded-full flex justify-start items-center content-center border border-[#E7EDED] gap-2"
        >
          <img
            :src="orderDetails?.service.service_name?.img"
            :alt="$t(`app.title`)"
            loading="lazy"
            class="w-[60px] h-[60px] object-cover rounded-full"
          />

          <div
            class="data-contain flex justify-between items-center content-center flex-wrap"
          >
            <div class="data">
              <h2
                class="text-semiDark lg:text-base text-sm font-medium lg:mb-1 mb-1"
              >
                {{ orderDetails?.service?.service_name?.service_name }}
              </h2>

              <span class="text-primary lg:text-xl text-lg font-bold">
                ${{ orderDetails?.service?.price }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="w-full flex flex-col gap-4 border-b border-[#E7EDED] pb-3 mb-3"
      >
        <span class="text-gray text-base font-normal">
          {{ $t(`sideNav.OrderDetails`) }}
        </span>

        <p class="text-dark text-base font-normal">
          {{ orderDetails?.details }}
        </p>
      </div>

      <p class="text-gray text-base font-medium lg:mb-3 mb-2">
        {{ $t(`pages.TaskLink`) }}
      </p>

      <a
        :href="orderDetails?.link"
        target="_blank"
        @click="link_pressed = true"
        class="badge lg:pb-2 py-1 lg:px-5 px-3 w-fit block bg-primary rounded-lg lg:text-2xl text-sm font-normal text-light"
        :class="{ 'ring-2 ring-green-500': link_pressed }"
      >
        {{ orderDetails?.link }}
        <span v-if="link_pressed" class="inline-block mr-2 text-green-300">✓</span>
      </a>

      <p class="text-gray text-base font-medium lg:mb-3 mb-2">
        {{ $t(`sideNav.RelatedFiles`) }}
      </p>

      <div
        v-if="orderDetails?.files?.length"
        class="flex items-center content-center gap-3"
      >
        <a
          v-for="file in orderDetails.files"
          :key="file.id"
          :href="file.url"
          target="_blank"
          class="w-fit py-3 px-5 bg-[#E4EDEA] rounded-full flex items-center content-center gap-3"
        >
          <img
            src="/img/icons/files.svg"
            class="w-6 h-6 object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />

          <span class="text-primary text-base font-normal">
            {{ $i18n.locale === 'ar' ?  `ملف مرفق` : `Attached File` }}
          </span>
        </a>
      </div>

      <!-- Earning Details Section -->
      <div class="w-full p-4 bg-[#F8FAFA] rounded-xl mt-5">
        <h3 class="text-semiDark text-base font-bold mb-3">
          {{ $i18n.locale === 'ar' ? 'تفاصيل الأرباح' : 'Earning Details' }}
        </h3>
        <div class="flex flex-col gap-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray">{{ $i18n.locale === 'ar' ? 'سعر الخدمة' : 'Service Price' }}</span>
            <span class="text-dark font-medium">${{ parseFloat(orderDetails?.price || 0).toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray">
              {{ $t(`checkOut.CashticsFees`) }}
              <span class="text-xs">({{ commissionPercentage.toFixed(0) }}%)</span>
            </span>
            <span class="text-gray font-medium">${{ commissionAmount.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold border-t border-[#E7EDED] pt-2 mt-1">
            <span class="text-semiDark">{{ $t(`home.TotalEarning`) }}</span>
            <span class="text-primary">${{ parseFloat(orderDetails?.price_after_commission || 0).toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="status === 'pending'"
      class="flex items-center content-center gap-5"
    >
      <customButton
        @click="submitData"
        width="lg:w-[190px] w-[150px] red-bk"
        :title="$t(`buttons.RefuseOrder`)"
        img="/img/icons/cancel.svg"
      />

      <customButton
        @click="acceptOrder"
        width="lg:w-[190px] w-[150px]"
        :title="$t(`buttons.AcceptOrder`)"
        img="/img/icons/check.svg"
      />
    </div>

    <div v-else-if="status === 'processing'">
      <div
        v-if="orderDetails?.service?.service_name?.type === 'video'"
        class="mt-4"
      >
        <p class="text-dark text-lg font-medium mb-3">
          {{ orderDetails.question }}
        </p>

        <formSelect
          id="YourAnswer"
          class="mb-3"
          v-model="selectedAnswerId"
          :label="$t(`inputs.YourAnswer`)"
          :placeholder="$t(`placeholder.select`)"
          :options="YourAnswer"
          :reduce="(option) => option.value"
          errorMessage=""
        />
      </div>

      <UploadImage
        v-else
        :name="$t(`inputs.UploadConfirmationImage`)"
        @file-selected="handleImageSelection"
        :preview="image"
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
        width="bubble-btn w-[250px] mt-4"
        :title="
          $t(`buttons.SubmitNowAndEarn`) +
          ` $${orderDetails?.price_after_commission || 0}`
        "
        @click="doneTask"
      />
    </div>

    <DoneModal :modelValue="modelValue">
      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <p class="text-semiDark lg:text-base font-bold">
          {{ $t(`modal.AreYouSureToRefuseThisOrder`) }}
        </p>

        <img
          src="/img/icons/delete-modal.svg"
          class="lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="refusedOrder()"
            width="w-full red-bk"
            :title="$t(`buttons.RefuseOrder`)"
          />

          <customButton
            @click="modelValue = !modelValue"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>

    <DoneModal :modelValue="submitModal">
      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <p class="text-semiDark lg:text-base font-bold">
          {{ $t(`modal.YourOrderHasBeenSubmittedSuccessfully`) }}
        </p>

        <img
          src="/img/icons/submit-modal.svg"
          class="lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="MyOrder()"
            width="w-full bubble-btn"
            :title="$t(`sideNav.myOrders`)"
          />

          <customButton
            @click="$router.push(localePath('/dashboard'))"
            width="w-full opacity-bk"
            :title="$t(`buttons.BackToHome`)"
          />
        </div>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import DoneModal from "@/components/core/DoneModal.vue";
import UploadImage from "@/components/core/UploadImage.vue";

export default {
  layout: `topNav`,
  scrollToTop: true,

  components: {
    DoneModal,
    UploadImage,
  },

  data() {
    return {
      modelValue: false,
      orderDetails: null,
      submitModal: false,
      selectedImage: null,
      image: null,
      agreeTermsConditions: false,
      selectedAnswerId: null,
      YourAnswer: [],
      link_pressed: false,
    };
  },

  async mounted() {
    const id = this.$route.params.id; // لو الـ route بالشكل /dashboard/orders/:id
    // لو query يبقى this.$route.query.id
    await this.getOrderDetails(id);
  },

  watch: {
    selectedAnswerId(newVal) {
      console.log("Selected Answer ID changed:", newVal);
      console.log("Type:", typeof newVal);
      if (newVal && typeof newVal === 'object') {
        console.log("Object keys:", Object.keys(newVal));
      }
    }
  },

  computed: {
    status() {
      return this.$route.query.status;
    },
    statusStyle() {
      return {
        pending: {
          bg: "#E7EDED",
          color: "#141414",
          en: "Pending",
          ar: "في الانتظار",
        },
        completed: {
          bg: "#E4EDEA",
          color: "#4C7B67",
          en: "Completed",
          ar: "مكتمل",
        },
        processing: {
          bg: "#DEEBF8",
          color: "#007AFF",
          en: "Processing",
          ar: "قيد التنفيذ",
        },
        canceled: {
          bg: "#FBEAE4",
          color: "#E22900",
          en: "Canceled",
          ar: "ملغي",
        },
      };
    },
    commissionAmount() {
      const price = parseFloat(this.orderDetails?.price) || 0;
      const priceAfterCommission = parseFloat(this.orderDetails?.price_after_commission) || 0;
      return Math.abs(priceAfterCommission - price);
    },
    commissionPercentage() {
      const price = parseFloat(this.orderDetails?.price) || 0;
      if (price === 0) return 0;
      return (this.commissionAmount / price) * 100;
    },
  },

  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },
    handleImageSelection(file) {
      this.selectedImage = file;
    },
    async submitData() {
      this.modelValue = true;
    },
    async getOrderDetails(id) {
      try {
        const res = await this.$axios.$get(`/special-order/details/${id}`);
        if (res.status && res.data) {
          this.orderDetails = res.data;

          // تحديث البيانات من الـ API
          this.service = {
            image: this.orderDetails.service.image,
            name: this.orderDetails.service.service_name.service_name,
            price: this.orderDetails.service.price,
          };

          // الإجابات لو موجودة
          if (this.orderDetails.answers?.length) {
            this.YourAnswer = this.orderDetails.answers.map((a) => ({
              name: a.answer,
              value: a.id,
            }));
            console.log("Answers mapped:", this.YourAnswer);
          }
        }
      } catch (error) {
        console.error(error);
      }
    },
    async acceptOrder() {
      try {
        await this.$axios.$post(
          `/accept/special-order/${this.orderDetails.id}`
        );
        this.$toast.success(this.$t(`modal.AcceptThisOrder`), {
          position: "top-right",
        });
        setTimeout(() => {
          this.$router.push(this.localePath({ path: "/dashboard/orders" }));
        }, 2000);
      } catch (error) {
        console.error(error);
      }
    },

    async refusedOrder() {
      try {
        await this.$axios.$post(
          `/decline/special-order/${this.orderDetails.id}`
        );
        this.modelValue = false;
        this.$toast.error(this.$t(`modal.RefuseThisOrder`), {
          position: "top-right",
        });
        setTimeout(() => {
          this.$router.push(this.localePath({ path: "/dashboard/orders" }));
        }, 2000);
      } catch (error) {
        console.error(error);
      }
    },
    async doneTask() {
      const type = this.orderDetails?.service?.service_name?.type;

      // تحقق من الضغط على الرابط أولاً
      if (!this.link_pressed) {
        this.$toast.error(this.$t(`messages.PleaseClickLink`));
        return;
      }

      // تحقق من الإجابة لو النوع video
      if (type === "video" && !this.selectedAnswerId) {
        this.$toast.error(this.$t(`messages.PleaseSelectAnswer`));
        return;
      }

      // تحقق من الصورة لو النوع image
      if (type !== "video" && !this.selectedImage) {
        this.$toast.error(this.$t(`messages.PleaseUploadImage`));
        return;
      }

      // تحقق من الموافقة على الشروط
      if (!this.agreeTermsConditions) {
        this.$toast.error(this.$t(`messages.PleaseAgreeTerms`));
        return;
      }

      try {
        const formData = new FormData();
        
        // إصلاح مشكلة answer_id - تأكد من إرسال القيمة الصحيحة
        let answerId = "";
        if (this.selectedAnswerId) {
          // لو كان object، خذ الـ value منه
          if (typeof this.selectedAnswerId === 'object' && this.selectedAnswerId.value) {
            answerId = this.selectedAnswerId.value;
          } else {
            // لو كان value مباشر
            answerId = this.selectedAnswerId;
          }
        }
        
        console.log("Selected Answer ID:", this.selectedAnswerId);
        console.log("Final Answer ID:", answerId);
        
        formData.append("answer_id", answerId);
        formData.append("submitted", true);
        formData.append("press_link", this.link_pressed ? 1 : 0);
        if (this.selectedImage) {
          formData.append("submittedSpecialOrder_img", this.selectedImage);
        }
        formData.append("id", this.orderDetails.id);

        const res = await this.$axios.$post(
          `/submit-order/${this.orderDetails.id}`,
          formData
        );

        if (res.status) {
          this.$toast.success(this.$t(`messages.SubmittedSuccessfully`));
          this.submitModal = true;
        }
      } catch (error) {
        console.error(error);
        this.$toast.error(this.$t(`messages.SomethingWentWrong`));
      }
    },
    MyOrder() {
      this.submitModal = false;
      this.$router.push(
        this.localePath({
          path: "/dashboard/orders/",
        })
      );
    },
  },

  head() {
    return { title: this.$t(`sideNav.OrderDetails`) };
  },
};
</script>

<style lang="scss"></style>
