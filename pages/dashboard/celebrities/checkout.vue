<template>
  <div>
    <div class="border-b border-[#E7EDED] lg:mb-6 mb-5">
      <CustomHeading
        image="/img/side-nav/checkout.svg"
        :title="$t(`pages.checkout`)"
        class="mb-0"
      />
    </div>
    <div class="grid lg:grid-cols-6 grid-cols-1 gap-4">
      <form
        class="flex flex-col gap-6 lg:col-start-1 lg:col-end-4 lg:order-1 order-2"
      >
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
        >
          <div class="flex items-center content-center justify-between mb-3">
            <h1 class="lg:text-xl text-bae font-normal text-semiDark">
              {{ $t(`inputs.payWithVisa`) }}
            </h1>

            <CustomRadio
              :label="$t(`inputs.use_visa`)"
              :modelValue="method_type"
              @update:modelValue="method_type = $event"
              value="card"
              name="method_type"
            />
          </div>

          <balanceCard img="/img/icons/visa.svg" noHover="noHover" />
        </div>
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC]"
        >
          <div class="flex items-center content-center justify-between mb-3">
            <h1 class="lg:text-xl text-bae font-normal text-semiDark">
              {{ $t(`inputs.PayWithWallet`) }}
            </h1>

            <CustomRadio
              :label="$t(`inputs.useWallet`)"
              :modelValue="method_type"
              @update:modelValue="method_type = $event"
              value="wallet"
              name="method_type"
            />
          </div>

          <balanceCard
            img="/img/balance/wallet-shape.svg"
            :money="`$ ${wallet}`"
            noHover="noHover"
            :title="$t(`home.CurrentBalance`)"
          />
        </div>
        <div class="flex justify-end mt-2">
          <customButton
            width="bubble-btn w-[174px]"
            :title="$t(`buttons.PayNow`)"
            :isLoading="isSubmitting"
            :disabled="!method_type"
            @click="submitData"
          />
        </div>
      </form>

      <div class="lg:col-start-4 lg:col-end-7 lg:order-2 order-1">
        <!-- Celebrity Info -->
        <div
          v-if="orderData && orderData.celebrity"
          class="contain w-full h-fit lg:p-5 p-3 bg-[#F8FAFA] lg:rounded-[20px] rounded-lg mb-5"
        >
          <div class="flex items-center gap-3">
            <img
              :src="orderData.celebrity.avatar"
              :alt="orderData.celebrity.name"
              class="w-[60px] h-[60px] object-cover rounded-full"
            />
            <div>
              <h2 class="text-semiDark lg:text-base text-sm font-medium">
                {{ orderData.celebrity.name }}
              </h2>
            </div>
          </div>
        </div>

        <!-- Important Note -->
        <!-- <div class="contain w-full h-fit lg:p-5 p-3 bg-[#E4EDEA] lg:rounded-[20px] rounded-lg mb-5">
          <h1 class="text-primary lg:text-base font-bold mb-2">
            {{ $t(`wallet.ImportantNote`) }}
          </h1>

          <p class="text-primary text-sm font-normal">
            {{ $t(`wallet.NotMessage`) }}
          </p>
        </div> -->

        <!-- Order Summary -->
        <div
          class="contain w-full h-fit lg:p-5 p-3 bg-[#F8FAFA] lg:rounded-[20px] rounded-lg"
        >
          <h1 class="text-semiDark lg:text-base font-bold mb-3">
            {{ $t(`pages.OrderSummary`) }}
          </h1>

          <ul class="list w-full flex flex-col gap-2">
            <!-- Services List -->
            <li
              v-for="(service, index) in orderData?.services || []"
              :key="index"
              class="w-full py-2 border-b border-dashed border-[#D7DCDC] flex justify-between items-center content-center"
            >
              <div class="flex items-center gap-2">
                <img
                  :src="service.image"
                  :alt="service.name"
                  class="w-[32px] h-[32px] object-cover rounded-full"
                />
                <span class="text-gray text-sm font-normal">
                  {{ service.name }}
                </span>
              </div>

              <span class="text-dark text-base font-normal">
                {{ service.price }}
              </span>
            </li>

            <!-- Total -->
            <li
              class="w-full py-2 flex justify-between items-center content-center"
            >
              <span class="text-gray text-base font-normal">
                {{ $t(`profile.totalPrice`) }}
              </span>

              <span class="text-primary text-xl font-bold">
                $ {{ orderData?.totalPrice || "0.00" }}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <DoneModal :modelValue="modelValue">
      <div class="text-center">
        <h1 class="lg:text-xl text-base font-medium text-semiDark">
          {{ $t(`modal.donePayment`) }}
        </h1>

        <img
          src="/img/icons/payment-done.svg"
          class="w-full lg:h-[250px] object-contain mx-auto lg:my-6 my-4"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <nuxt-link :to="localePath('/dashboard')">
          <customButton
            width="bubble-btn w-full"
            :title="$t(`buttons.BackToHome`)"
          />
        </nuxt-link>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import balanceCard from "@/components/core/BalanceCard.vue";
import DoneModal from "@/components/core/DoneModal.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    balanceCard,
    DoneModal,
  },

  data() {
    return {
      method_type: "",
      modelValue: false,
      isSubmitting: false,
      wallet: 0,
      orderData: null,
    };
  },

  methods: {
    async getWalletData() {
      try {
        const { data } = await this.$axios.$get("/user-wallet");
        this.wallet = data.total_balance;
      } catch (error) {
        console.error("Error fetching wallet data:", error);
      }
    },

    async submitData() {
      try {
        this.isSubmitting = true;

        if (this.method_type === "card") {
          // Pay with card - redirect to Stripe Checkout
          await this.processCardPayment();
        } else {
          // Pay with wallet
          await this.processWalletPayment();
        }
      } catch (error) {
        console.error("Error processing payment:", error);
        const errorMessage =
          error.response?.data?.message ||
          "Failed to process payment. Please try again.";
        if (this.$toast) {
          this.$toast.error(errorMessage);
        }
        this.isSubmitting = false;
      }
    },

    buildFormData(paymentMethod) {
      const formData = new FormData();

      formData.append("celebrity_id", this.orderData.celebrity.id);

      this.orderData.services.forEach((service, index) => {
        formData.append(`services[${index}][service_id]`, service.id);
        formData.append(`services[${index}][details]`, service.details || "");
        formData.append(`services[${index}][link]`, service.link || "");

        // VIDEO SERVICE
        if (service.type === "video") {
          formData.append(
            `services[${index}][question]`,
            service.question || ""
          );

          if (Array.isArray(service.answers)) {
            service.answers.forEach((answer, i) => {
              formData.append(`services[${index}][answers][${i}]`, answer);
            });
          }

          formData.append(
            `services[${index}][correct_answer_index]`,
            service.correctAnswerIndex ?? 0
          );
        }

        // ✅ FILES (المهم)
        if (
          window.celebrityOrderRawFiles &&
          window.celebrityOrderRawFiles[index]
        ) {
          window.celebrityOrderRawFiles[index].forEach((file, fileIndex) => {
            if (file instanceof File) {
              formData.append(`services[${index}][files][${fileIndex}]`, file);
            }
          });
        }
      });

      formData.append("payment_method", paymentMethod);

      return formData;
    },
    async processWalletPayment() {
      try {
        const formData = this.buildFormData("wallet");

        await this.$axios.post("/store/order", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        // Clear localStorage
        localStorage.removeItem("orderData");
        localStorage.removeItem("selectedService");

        this.$toast.success(this.$t(`modal.donePayment`));
        this.$router.push(this.localePath("/dashboard/my-requests"));
      } catch (error) {
        throw error;
      } finally {
        this.isSubmitting = false;
      }
    },

    async processCardPayment() {
      try {
        const formData = this.buildFormData("card");

        // Get user email from store
        const user = this.$store.getters["auth/getUser"];
        const email = user?.email || "";

        // Build return URLs with type parameter
        const baseUrl = window.location.origin;
        const successUrl = `${baseUrl}${this.localePath(
          "/dashboard/checkout/success"
        )}?type=order_creation`;
        const failedUrl = `${baseUrl}${this.localePath(
          "/dashboard/checkout/failed"
        )}?type=order_creation`;

        formData.append("email", email);
        formData.append("return_url", successUrl);
        formData.append("cancel_url", failedUrl);

        const response = await this.$axios.$post("/store/order", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        // Check if response has checkout_url
        if (response && response.checkout_url) {
          // Clear localStorage before redirecting
          localStorage.removeItem("orderData");
          localStorage.removeItem("selectedService");
          // Redirect to Stripe Checkout
          window.location.href = response.checkout_url;
        } else if (response && response.data && response.data.checkout_url) {
          localStorage.removeItem("orderData");
          localStorage.removeItem("selectedService");
          window.location.href = response.data.checkout_url;
        } else {
          throw new Error("Invalid response from server - no checkout URL");
        }
      } catch (error) {
        throw error;
      }
    },
  },

  mounted() {
    this.getWalletData();

    // Check if orderData exists, if not redirect back
    const savedData = localStorage.getItem("orderData");
    if (!savedData) {
      this.$router.push(this.localePath("/dashboard/celebrities"));
      return;
    }

    this.orderData = JSON.parse(savedData);
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`pages.checkout`) };
  },
};
</script>

<style lang="scss"></style>
