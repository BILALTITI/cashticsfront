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
      <CustomHeading :title="$t('buttons.OpenNewTicket')" class="mb-0" />
    </div>

    <div class="grid lg:grid-cols-12 grid-cols-1 gap-4">
      <div class="lg:col-start-3 lg:col-end-11">
        <form @submit.prevent="submitTicket" class="flex flex-col gap-5">
          
          <!-- Title -->
          <inputField
            :placeholder="$t(`placeholder.EnterYourTicketAddress`)"
            :labelName="$t(`inputs.TicketAddress`)"
            v-model="ticketTitle"
            type="text"
            :errorMessage="errors.title ? errors.title[0] : ''"
          />

          <!-- Department -->
          <formSelect
            id="Department"
            :label="$t(`inputs.TicketDepartment`)"
            :placeholder="$t(`placeholder.select`)"
            :options="departments"
            v-model="selectedDepartment"
            :errorMessage="errors.department_id ? errors.department_id[0] : ''"
          />

          <!-- Message -->
          <TextArea
            :labelName="$t(`inputs.YourMessage`)"
            :placeholder="$t(`placeholder.WriteHere`)"
            :modelValue="ticketMessage"
            @update:modelValue="(val) => (ticketMessage = val)"
            :errorMessage="errors.message ? errors.message[0] : ''"
          />

          <div class="lg:col-start-1 lg:col-end-3 w-full pt-6 border-t border-[#E7EDED] flex justify-end">
            <customButton
              width="bubble-btn lg:w-[175px] w-[120px]"
              :title="$t(`buttons.SendMessage`)"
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
      departments: [],
      ticketTitle: "",
      ticketMessage: "",
      selectedDepartment: null,
      isSubmitting: false,
      errors: {},
    };
  },

  mounted() {
    this.getDepartments();
  },

  methods: {
    async getDepartments() {
      try {
        const res = await this.$axios.$get("/ticket-departments"); // لو عندك endpoint للأقسام
        if (res.status) {
          this.departments = res.data.map((item) => ({
            id: item.id,
            name: item.name,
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
        this.$router.push(this.localePath("/"));
      }
    },

    async submitTicket() {
      this.isSubmitting = true;
      try {
        const payload = {
          title: this.ticketTitle,
          department_id: this.selectedDepartment?.id,
          message: this.ticketMessage,
        };

        const res = await this.$axios.$post("/create/ticket", payload);

        if (res.status) {
          this.$router.push(this.localePath("/dashboard/our-support"));
        }
      } catch (error) {
        if (error.response && error.response.data && error.response.data.errors) {
          this.errors = error.response.data.errors;
        }
        console.error(error);
      } finally {
        this.isSubmitting = false;
      }
    },
  },

  head() {
    return { title: this.$t("sideNav.OurSupport") };
  },
};
</script>
