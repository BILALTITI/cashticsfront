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
      <CustomHeading
        :title="
          mode === 'edit' ? $t('buttons.EditService') : $t('buttons.addService')
        "
        class="mb-0"
      />
    </div>

    <div class="grid lg:grid-cols-12 grid-cols-1 gap-4">
      <div class="lg:col-start-3 lg:col-end-10">
        <form @submit.prevent="submitData" class="flex flex-col gap-5">
          <div class="grid lg:grid-cols-2 grid-cols-1 gap-5">
            <formSelect
              id="Platform"
              :label="$t(`inputs.Platform`)"
              :placeholder="$t(`placeholder.select`)"
              :options="platforms"
              v-model="selectedPlatform"
              optionLabel="name"
              optionValue="id"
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
              :errorMessage="
                errors.service_name_id ? errors.service_name_id[0] : ''
              "
            />
          </div>

          <inputField
            v-model="price"
            :placeholder="`25.0`"
            :labelName="$t(`inputs.ServicePrice`)"
            type="number"
            :errorMessage="errors.price ? errors.price[0] : ''"
            icon="dollar"
          />

          <inputField
            v-model="provider_account"
            :placeholder="`https://example.com`"
            :labelName="$t(`inputs.ProviderAccount`)"
            icon="attach"
            type="url"
            :errorMessage="
              errors.provider_account ? errors.provider_account[0] : ''
            "
          />

          <div class="lg:col-start-1 lg:col-end-3 grid grid-cols-1 gap-5">
            <TextArea
              :labelName="$t(`pages.TaskDetails`)"
              :placeholder="$t(`placeholder.WriteHere`)"
              :modelValue="task_details"
              @update:modelValue="(val) => (task_details = val)"
              :errorMessage="
                errors.service_details ? errors.service_details[0] : ''
              "
            />
          </div>

          <div
            class="lg:col-start-1 lg:col-end-3 w-full pt-6 border-t border-[#E7EDED] flex justify-end"
          >
            <customButton
              width="bubble-btn lg:w-[175px] w-[120px]"
              :title="
                mode === 'edit'
                  ? $t('buttons.SaveChanges')
                  : $t('buttons.addService')
              "
              :isLoading="isSubmitting"
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: `topNav`,
  scrollToTop: true,

  data() {
    return {
      platforms: [],
      ServiceName: [],
      selectedPlatform: null,
      selectedServiceName: null,
      price: "",
      provider_account: "",
      task_details: "",
      errors: {},
      serviceData: null,
      isSubmitting: false,
    };
  },

  async mounted() {
    // جلب البلاتفورمز أولاً
    await this.getSocials();

    // إذا كان في edit mode، جلب بيانات السيرفس
    if (this.mode === "edit" && this.serviceId) {
      await this.fetchServiceData();
      this.fillForm();
    }
  },

  watch: {
    selectedPlatform(newVal) {
      if (!newVal) {
        this.ServiceName = [];
        this.selectedServiceName = null;
        return;
      }

      const platform = this.platforms.find((p) => p.id === newVal.id);
      this.ServiceName = platform
        ? platform.service_names.map((s) => ({
            id: s.id,
            name: s.service_name,
          }))
        : [];

      if (this.mode === "edit" && this.serviceData) {
        const serviceNameId = this.serviceData.service_name?.id;
        this.selectedServiceName =
          this.ServiceName.find((s) => s.id === serviceNameId) || null;
      }
    },
    serviceData(newVal) {
      // لا نعمل fillForm هنا، فقط نحدث selectedPlatform
      if (newVal && this.platforms.length > 0) {
        this.updateSelectedPlatform();
      }
    },
    platforms(newVal) {
      // لا نعمل fillForm هنا، فقط نحدث selectedPlatform
      if (newVal.length > 0 && this.serviceData) {
        this.updateSelectedPlatform();
      }
    },
  },

  computed: {
    mode() {
      return this.$route.query.mode;
    },
    serviceId() {
      return this.$route.query.id;
    },
  },

  methods: {
    async fetchServiceData() {
      try {
        const response = await this.$axios.$get(`/services/${this.serviceId}`);

        if (response.status) {
          this.serviceData = response.data;
          this.fillForm();
        }
      } catch (err) {
        console.error("Error fetching service data:", err);
      }
    },

    async getSocials() {
      try {
        const res = await this.$axios.$get("/socials");
        if (res.status) {
          this.platforms = res.data.map((item) => ({
            id: item.id,
            name: item.name,
            icon: item.icon,
            service_names: item.service_names,
          }));
        }
      } catch (error) {
        console.error("Error fetching socials:", error);
      }
    },

    updateSelectedPlatform() {
      const data = this.serviceData;
      const serviceNameId = data.service_name?.id;

      const platform = this.platforms.find((p) =>
        p.service_names.some((s) => s.id === serviceNameId)
      );

      this.selectedPlatform = platform || null;

      if (platform) {
        this.ServiceName = platform.service_names.map((s) => ({
          id: s.id,
          name: s.service_name,
        }));

        this.selectedServiceName =
          this.ServiceName.find((s) => s.id === serviceNameId) || null;
      }
    },

    fillForm() {
      const data = this.serviceData;
      this.price = data.price || "";
      this.provider_account = data.provider_account || "";
      this.task_details = data.service_details || "";
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },

    async submitData() {
      this.isSubmitting = true;
      try {
        const formData = new FormData();
        formData.append("social_id", this.selectedPlatform?.id);
        formData.append("service_name_id", this.selectedServiceName?.id);
        formData.append("price", this.price);
        formData.append("service_details", this.task_details);
        formData.append("provider_account", this.provider_account);

        let res;
        if (this.mode === "edit" && this.serviceData) {
          res = await this.$axios.$post(
            `/update/services/${this.serviceData.id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );
        } else {
          res = await this.$axios.$post("/services", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        }

        if (res.status) {
          const user = this.$store.getters["auth/getUser"];
          this.$router.push(
            this.localePath({
              path: "/dashboard/profile",
              query: {
                type: user?.type || "",
                uuid: user?.uuid || "",
              },
            })
          );
        }
      } catch (error) {
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors;
        }
      } finally {
        this.isSubmitting = false;
      }
    },
  },

  head() {
    return { title: this.$t("buttons.RequestAService") };
  },
};
</script>
