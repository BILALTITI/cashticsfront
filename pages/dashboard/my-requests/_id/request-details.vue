<template>
  <div>
    <div
      class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2"
    >
      <CustomHeading
        image="/img/side-nav/my-requests.svg"
        :title="$t(`inputs.RequestDetails`)"
        class="mb-0"
        style="margin-bottom: 0px"
      />

      <div class="flex items-center gap-3">
        <button
          @click="submitDeleteData(row)"
          class="w-[36px] h-[36px] flex items-center justify-center"
        >
          <img
            src="/img/icons/delete.svg"
            class="w-full h-full object-contain"
            loading="lazy"
          />
        </button>

        <!-- <nuxt-link
          :to="{
            path: `/dashboard/my-requests/actions/${id}`,
          }"
          class="w-[36px] h-[36px] flex items-center justify-center"
        >
          <img
            src="/img/icons/edit.svg"
            class="w-full h-full object-contain"
            loading="lazy"
          />
        </nuxt-link> -->
      </div>
    </div>

    <div class="w-full lg:pb-3 pb-2">
      <!-- Celebrity Info (Special Orders Only) -->
      <div
        v-if="isSpecialOrder && requestDetails?.celebrity"
        class="flex items-center gap-4 mb-4 p-4 bg-[#F8FAFA] rounded-xl"
      >
        <img
          :src="requestDetails.celebrity.avatar"
          :alt="requestDetails.celebrity.f_name"
          class="w-[60px] h-[60px] rounded-full object-cover"
        />
        <div>
          <h3 class="text-dark text-lg font-bold">
            {{ requestDetails.celebrity.f_name }}
            {{ requestDetails.celebrity.l_name }}
          </h3>
          <span class="text-gray text-sm"
            >@{{ requestDetails.celebrity.username }}</span
          >
        </div>
      </div>

      <!-- Client Info & Status (Special Orders Only) -->
      <div
        v-if="isSpecialOrder"
        class="flex items-center justify-between flex-wrap gap-3 mb-4"
      >
        <div v-if="requestDetails?.client_name" class="flex items-center gap-2">
          <span class="text-gray text-sm">{{
            $i18n.locale === "ar" ? "اسم العميل:" : "Client:"
          }}</span>
          <span class="text-dark font-medium">{{
            requestDetails?.client_name || "-"
          }}</span>
        </div>
        <div v-if="requestDetails?.created_at" class="flex items-center gap-2">
          <span class="text-gray text-sm">{{
            $i18n.locale === "ar" ? "التاريخ:" : "Date:"
          }}</span>
          <span class="text-dark font-medium">{{
            requestDetails?.created_at || "-"
          }}</span>
        </div>
        <div
          v-if="requestDetails?.status"
          class="pb-2 pt-1 px-4 bg-[#E4EDEA] rounded-full text-sm text-primary font-medium"
        >
          {{ requestDetails.status }}
        </div>
      </div>

      <h2 class="text-dark text-2xl font-bold">
        {{ serviceName }}
      </h2>

      <p class="text-base font-medium text-gray my-3">
        {{ $t(`pages.TaskDetails`) }}
      </p>

      <p class="text-base font-medium text-dark mb-3">
        {{ taskDetails }}
        <br />
        Post Link:
        <a :href="taskLink" target="_blank" class="text-blue-500">{{
          taskLink
        }}</a>
      </p>

      <!-- Attached Files (Special Orders Only) -->
      <div
        v-if="
          isSpecialOrder &&
          requestDetails?.files &&
          requestDetails.files.length > 0
        "
        class="my-4"
      >
        <p class="text-base font-medium text-gray mb-3">
          {{ $i18n.locale === "ar" ? "الملفات المرفقة:" : "Attached Files:" }}
        </p>
        <div class="flex flex-wrap gap-3">
          <a
            v-for="file in requestDetails.files"
            :key="file.id"
            :href="file.url"
            target="_blank"
            class="block"
          >
            <img
              :src="file.url"
              :alt="'File ' + file.id"
              class="w-[100px] h-[100px] object-cover rounded-lg border border-[#E7EDED] hover:border-primary transition-colors"
            />
          </a>
        </div>
      </div>

      <!-- Task Image (Audience Orders) -->
      <div v-if="!isSpecialOrder && requestDetails?.image" class="my-4">
        <p class="text-base font-medium text-gray mb-3">
          {{ $i18n.locale === "ar" ? "صورة المهمة:" : "Task Image:" }}
        </p>
        <a :href="requestDetails.image" target="_blank" class="block w-fit">
          <img
            :src="requestDetails.image"
            alt="Task Image"
            class="w-[150px] h-[150px] object-cover rounded-lg border border-[#E7EDED] hover:border-primary transition-colors"
          />
        </a>
      </div>

      <ul
        class="badge flex items-center content-center gap-3 flex-wrap lg:mt-4 mt-3"
      >
        <!-- Platform/Social -->
        <li
          v-if="platformName"
          class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
        >
          {{ platformName }}
        </li>

        <!-- Country -->
        <li
          v-if="requestDetails?.country"
          class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
        >
          {{ requestDetails.country }}
        </li>

        <!-- Age Range -->
        <li
          v-if="ageRange"
          class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
        >
          {{ ageRange }}
        </li>

        <!-- Total Budget (not for special orders) -->
        <li
          v-if="!isSpecialOrder && totalBudget"
          class="pb-2 pt-1 lg:px-6 px-4 w-fit block bg-[#E4EDEA] rounded-full lg:text-2xl text-sm text-primary font-medium"
        >
          {{ $t(`tables.TotalBudget`) }} : {{ totalBudget }}$
        </li>
      </ul>

      <!-- Price Breakdown (for Special Orders) -->
      <!-- <div v-if="isSpecialOrder && requestDetails?.price" class="mt-4 p-4 bg-[#F8FAFA] rounded-xl">
        <h3 class="text-semiDark text-base font-bold mb-3">
          {{ $i18n.locale === 'ar' ? 'تفاصيل السعر' : 'Price Details' }}
        </h3>
        <div class="flex flex-col gap-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray">{{ $i18n.locale === 'ar' ? 'السعر الكلي' : 'Total Price' }}</span>
            <span class="text-dark font-medium">${{ parseFloat(requestDetails.price).toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray">
              {{ $t(`checkOut.CashticsFees`) }}
              <span class="text-xs">({{ commissionPercentage.toFixed(0) }}%)</span>
            </span>
            <span class="text-gray font-medium">${{ commissionAmount.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold border-t border-[#E7EDED] pt-2 mt-1">
            <span class="text-semiDark">{{ $i18n.locale === 'ar' ? 'المبلغ للمشهور' : 'Amount for Celebrity' }}</span>
            <span class="text-primary">${{ parseFloat(requestDetails.price_after_commission || 0).toFixed(2) }}</span>
          </div>
        </div>
      </div> -->
    </div>

    <div v-if="isLoading" class="flex justify-center py-10">
      <CustomLoader />
    </div>

    <div v-else>
      <div v-if="hasServiceProviderData">
        <div
          class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2"
        >
          <CustomHeading
            :title="$t(`sideNav.ServiceProviders`)"
            class="mb-0"
            style="margin-bottom: 0px"
          />
        </div>

        <TableComponent
          :headers="headers"
          :data="serviceProviders"
          :currentPage="currentPage"
          :totalPages="totalPages"
          @page-change="handlePageChange"
          :showActions="true"
          :locale="$i18n.locale"
          class="request-details-table"
        >
          <template v-slot="{ row }">
            <div class="flex items-center gap-3">
              <customButton
                v-if="row._flag === 1"
                @click="submitData(row, 'unflag')"
                width="lg:w-full w-[120px] bubble-btn"
                img="/img/icons/unflag.svg"
                :title="$t(`buttons.UnflagHim`)"
              />

              <customButton
                v-else
                @click="submitData(row, 'flag')"
                width="lg:w-full w-[120px] red-bk"
                img="/img/icons/flag.svg"
                :title="$t(`buttons.FlagHim`)"
              />
            </div>
          </template>
        </TableComponent>
      </div>

      <div v-else-if="!isSpecialOrder">
        <NoData />
      </div>
    </div>

    <DoneModal :modelValue="modelValue" width="lg:w-[630px] w-full">
      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <p class="text-semiDark lg:text-base font-bold">
          {{ $t(`modal.AreYouSureToFlagThisUser`) }}
        </p>

        <div class="w-full grid grid-cols-1 gap-4">
          <UploadImage
            :name="$t(`inputs.UploadConfirmationImage`)"
            @file-selected="handleImageSelection"
            :preview="image"
          />

          <TextArea
            :labelName="$t(`pages.TaskDetails`)"
            :placeholder="$t(`placeholder.WriteHere`)"
            :modelValue="confirmation_message"
            @update:modelValue="(val) => (confirmation_message = val)"
            :errorMessage="
              errors.confirmation_message ? errors.confirmation_message[0] : ''
            "
          />
        </div>

        <div class="message w-full lg:p-5 py-3 px-2 bg-[#F8FAFA] rounded-2xl">
          <span class="text-dark font-normal text-sm">
            {{ $t(`modal.YouMustBeCareful`) }}
          </span>
        </div>

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="toggleFlag"
            width="w-full red-bk"
            :title="$t(`buttons.Confirm`)"
          />

          <customButton
            @click="modelValue = false"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>

    <DoneModal :modelValue="DeleteModelValue" width="lg:w-[630px] w-full">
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

        <div class="message w-full lg:p-5 py-3 px-2 bg-[#F8FAFA] rounded-2xl">
          <span class="text-dark font-normal text-sm">
            {{ $t(`modal.deleteRequest`) }}
            <span class="text-[#E22900]">
              {{ requestDetails?.budget || "0" }}$
            </span>
            {{ $t(`modal.willBeDeducted`) }}
          </span>
        </div>

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="deleteRequest()"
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
import TableComponent from "@/components/core/TableComponent.vue";
import NoData from "@/components/core/NoData.vue";
import UploadImage from "@/components/core/UploadImage.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,
  components: {
    TableComponent,
    DoneModal,
    NoData,
    UploadImage,
  },

  data() {
    return {
      modelValue: false,
      DeleteModelValue: false,
      selectedRow: null,
      requestDetails: null, // لتخزين تفاصيل الطلب
      serviceProviders: [], // لتخزين مزودي الخدمة
      currentPage: 1,
      totalPages: 1,
      isLoading: false,
      selectedImage: null,
      confirmation_message: "",
      errors: {},
      isLoading: true,
    };
  },

  methods: {
    handleImageSelection(file) {
      this.selectedImage = file;
    },
    async fetchRequestDetails(type, id, page = 1) {
      this.isLoading = true;
      try {
        // Convert Arabic type to English (lowercase)
        let englishType = type?.toLowerCase();
        if (type === "المشهور") {
          englishType = "celebrity";
        } else if (type === "الجمهور") {
          englishType = "audience";
        }

        // Different endpoint based on type
        const isSpecial = englishType === "celebrity" || englishType === "special";
        const url = isSpecial
          ? `/request/details/${englishType}/${id}?page=${page}`
          : `/request/details/${englishType}/${id}?page=${page}`;

        const response = await this.$axios.$get(url);

        if (response.status && response.data) {
          // Handle both array (old format) and object (special order format)
          const request = Array.isArray(response.data)
            ? response.data[0]
            : response.data;

          this.requestDetails = request;

          // تعبئة جدول مزودي الخدمة
          // Handle service_provider (single - for celebrity) or service_providers.data (array - for audience)
          if (request.service_provider) {
            // Celebrity order - single service provider
            const provider = request.service_provider;
            this.serviceProviders = [
              {
                id: provider.id,
                "#": 1,
                Name: provider.user,
                AccountLink: provider.account_link
                  ? provider.account_link
                  : "-",
                ConfirmationImgLink: provider.confirmation_link_img,
                _flag: provider.flag,
              },
            ];
            this.currentPage = 1;
            this.totalPages = 1;
          } else if (request.service_providers?.data) {
            // Audience order - multiple service providers
            this.serviceProviders = request.service_providers.data.map(
              (provider, index) => ({
                id: provider.id,
                "#": index + 1,
                Name: provider.user,
                AccountLink: provider.account_link
                  ? provider.account_link
                  : "-",
                ConfirmationImgLink: provider.confirmation_link_img,
                _flag: provider.flag,
              })
            );

            // صفحات الجدول
            const meta = request.service_providers.meta;
            this.currentPage = meta?.current_page || 1;
            this.totalPages = meta?.last_page || 1;
          }
        }
      } catch (error) {
        console.error("Error fetching request details:", error);
      } finally {
        this.isLoading = false;
      }
    },
    async handlePageChange(page) {
      const { id } = this.$route.params;
      const { type } = this.$route.query;
      this.fetchRequestDetails(type, id, page);
    },

    async toggleFlag() {
      try {
        if (!this.confirmation_message) {
          this.errors.confirmation_message = [this.$t("validation.required")];
          return;
        }

        const { type } = this.$route.query;
        const submissionId = this.selectedRow.id;

        // Convert Arabic type to English
        let englishType = type;
        if (type === "المشهور") {
          englishType = "celebrity";
        } else if (type === "الجمهور") {
          englishType = "audience";
        }

        const formData = new FormData();
        formData.append("reason_flag", this.confirmation_message);
        if (this.selectedImage) {
          formData.append("files[0]", this.selectedImage);
        }

        const url = `/flag-toggle/${englishType}/${submissionId}`;
        await this.$axios.$post(url, formData);

        this.modelValue = false;
        this.confirmation_message = "";
        this.selectedImage = null;

        // بعد النجاح، اعمل refresh للبيانات
        this.handlePageChange(this.currentPage);
      } catch (error) {
        console.error("Error toggling flag:", error);
      }
    },

    async submitData(row) {
      this.selectedRow = row;
      this.modelValue = true;
    },

    async submitDeleteData(row) {
      this.selectedRow = row;
      this.DeleteModelValue = true;
    },

    async deleteRequest() {
      try {
        this.isLoading = true;

        const { id } = this.$route.params;
        const { type: TaskType } = this.$route.query;

        // Convert Arabic type to English (lowercase)
        let englishType = TaskType?.toLowerCase();
        if (TaskType === "المشهور") {
          englishType = "celebrity";
        } else if (TaskType === "الجمهور") {
          englishType = "audience";
        }

        // Use different endpoint for Celebrity orders
        const isCelebrity = englishType === "celebrity";

        let response;
        if (isCelebrity) {
          // Celebrity orders use POST method
          response = await this.$axios.$post(
            `/special-order/${id}/request-delete`
          );
        } else {
          // Normal tasks use DELETE method
          response = await this.$axios.$delete(
            `/cancel/request/${englishType}/${id}`
          );
        }

        if (response.status) {
          this.$toast.success(response.message);
          this.$router.push(
            this.localePath({ path: "/dashboard/my-requests/" })
          );
        } else {
          this.$toast.error(response.message);
        }
      } catch (error) {
        this.$toast.error(error.response?.data?.message || "Error occurred");
      } finally {
        this.isLoading = false;
        this.DeleteModelValue = false;
        this.selectedRow = null;
      }
    },
  },

  mounted() {
    const { id } = this.$route.params;
    const { type } = this.$route.query;
    this.fetchRequestDetails(type, id);
  },

  computed: {
    isSpecialOrder() {
      const type = this.$route.query.type?.toLowerCase();
      return type === "special" || type === "celebrity" || type === "المشهور";
    },
    headers() {
      return [
        `#`,
        this.$t(`tables.Name`),
        this.$t(`tables.AccountLink`),
        this.$t(`tables.ConfirmationImgLink`),
      ];
    },
    // Check if service providers have actual data (not just empty/"-" values)
    hasServiceProviderData() {
      if (this.serviceProviders.length === 0) return false;
      // Check if at least one provider has a valid Name
      return this.serviceProviders.some(
        (provider) => provider.Name && provider.Name !== "-"
      );
    },
    commissionAmount() {
      const price = parseFloat(this.requestDetails?.price) || 0;
      const priceAfterCommission =
        parseFloat(this.requestDetails?.price_after_commission) || 0;
      return price - priceAfterCommission;
    },
    commissionPercentage() {
      const price = parseFloat(this.requestDetails?.price) || 0;
      if (price === 0) return 0;
      return (this.commissionAmount / price) * 100;
    },
    serviceName() {
      // Handle different data structures
      if (this.requestDetails?.service_name) {
        return this.requestDetails.service_name;
      }
      if (this.requestDetails?.service?.service_name?.service_name) {
        return this.requestDetails.service.service_name.service_name;
      }
      return "";
    },
    // Task details - handles both 'details' (special order) and 'task_details' (audience)
    taskDetails() {
      return (
        this.requestDetails?.details || this.requestDetails?.task_details || ""
      );
    },
    // Task link - handles both 'link' (special order) and 'task_link' (audience)
    taskLink() {
      return this.requestDetails?.link || this.requestDetails?.task_link || "#";
    },
    // Platform name - handles both 'platform' (special order) and 'social.name' (audience)
    platformName() {
      return (
        this.requestDetails?.platform || this.requestDetails?.social?.name || ""
      );
    },
    // Age range - handles both formats
    ageRange() {
      const minAge =
        this.requestDetails?.age_range?.min_age || this.requestDetails?.min_age;
      const maxAge =
        this.requestDetails?.age_range?.max_age || this.requestDetails?.max_age;
      if (minAge && maxAge) {
        const toText = this.$i18n.locale === "ar" ? "الي" : "to";
        const yearsText = this.$i18n.locale === "ar" ? "سنة" : "years old";
        return `${minAge} ${toText} ${maxAge} ${yearsText}`;
      }
      return "";
    },
    // Total budget - handles different field names
    totalBudget() {
      return (
        this.requestDetails?.budget ||
        this.requestDetails?.total_amount ||
        this.requestDetails?.price ||
        ""
      );
    },
  },

  head() {
    return { title: this.$t(`sideNav.myRequests`) };
  },
};
</script>
