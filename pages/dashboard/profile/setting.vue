<template>
  <div class="lg:w-3/4 w-full mx-auto">
    <div class="flex items-center content-center gap-4 lg:mb-8 mb-5">
      <nuxt-link :to="localePath(`/dashboard/profile?uuid=${uuid}`)" class="w-[40px] h-[40px] flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </nuxt-link>

      <h1 class="lg:text-3xl text-xl font-bold text-semiDark -mt-1">
        {{ $t(`home.AccountSettings`) }}
      </h1>
    </div>

    <div class="flex flex-col gap-5">
      <div
        class="flex items-center content-center gap-4 pb-5 border-b border-solid border-[#E7EDED]"
      >
        <img
          src="/img/icons/lang.svg"
          class="lg:w-[50px] w-[40px] lg:h-[50px] h-[40px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <span class="text-dark text-base font-normal">
          {{ $t(`profile.Language`) }}
        </span>

        <nuxt-link
          :to="switchLocalePath($i18n.locale === 'en' ? 'ar' : 'en')"
          class="w-[84px] h-[40px] bg-[#F8FAFA] rounded-full flex items-center content-center justify-between p-1 language-shape relative z-10 overflow-hidden ltr:ml-auto rtl:mr-auto"
          :class="$i18n.locale === `en` ? `after:left-1` : `after:left-1`"
        >
          <span
            class="w-[32px] h-[32px] flex items-center content-center justify-center text-[#868989] text-sm font-medium"
            :class="$i18n.locale === `en` ? `text-light` : `text-[#868989]`"
          >
            EN
          </span>

          <span
            class="w-[32px] h-[32px] flex items-center content-center justify-center text-[#868989] text-sm font-medium"
            :class="$i18n.locale === `ar` ? `text-light` : `text-[#868989]`"
          >
            AR
          </span>
        </nuxt-link>
      </div>

      <div
        @click="modelValue = true"
        class="flex items-center content-center gap-4 pb-5 border-b border-solid border-[#E7EDED] cursor-pointer lg:mb-10 mb-5"
      >
        <img
          src="/img/icons/change-pass.svg"
          class="lg:w-[50px] w-[40px] lg:h-[50px] h-[40px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <span class="text-dark text-base font-normal">
          {{ $t(`profile.ChangePassword`) }}
        </span>

        <img
          src="/img/icons/arrow.svg"
          alt=""
          class="w-[20px] h-[20px] object-contain ltr:ml-auto rtl:mr-auto rtl:-scale-x-100"
        />
      </div>

      <div
        @click="modelValueLogout = true"
        class="flex items-center content-center gap-4 pb-5 border-b border-solid border-[#E7EDED] cursor-pointer"
      >
        <img
          src="/img/icons/logout.svg"
          class="lg:w-[50px] w-[40px] lg:h-[50px] h-[40px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <span class="text-dark text-base font-normal">
          {{ $t(`profile.logout`) }}
        </span>

        <img
          src="/img/icons/arrow.svg"
          alt=""
          class="w-[20px] h-[20px] object-contain ltr:ml-auto rtl:mr-auto rtl:-scale-x-100"
        />
      </div>

      <div
        @click="modelValueDeleteAccount = true"
        class="flex items-center content-center gap-4 pb-5 border-b border-solid border-[#E7EDED] cursor-pointer"
      >
        <img
          src="/img/icons/delete-account.svg"
          class="lg:w-[50px] w-[40px] lg:h-[50px] h-[40px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <span class="text-dark text-base font-normal">
          {{ $t(`profile.deleteAccount`) }}
        </span>

        <img
          src="/img/icons/arrow.svg"
          alt=""
          class="w-[20px] h-[20px] object-contain ltr:ml-auto rtl:mr-auto rtl:-scale-x-100"
        />
      </div>
    </div>

    <!--change password modal-->
    <DoneModal :modelValue="modelValue" width="lg:w-[630px] w-full">
      <div
        class="flex-data flex justify-between items-center content-center gap-2 pb-3 border-b border-[#E7EDED] mb-5"
      >
        <h1 class="text-dark lg:text-xl text-base font-bold">
          {{ $t(`profile.ChangePassword`) }}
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

      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <div class="w-full grid grid-cols-1 gap-4">
          <inputField
            placeholder="******"
            :labelName="$t(`inputs.oldPassword`)"
            type="password"
            v-model="oldPassword"
            :errorMessage="errors.old_password ? errors.old_password[0] : ''"
          />
          <inputField
            placeholder="******"
            :labelName="$t(`inputs.NewPassword`)"
            type="password"
            v-model="newPassword"
            :errorMessage="errors.new_password ? errors.new_password[0] : ''"
          />

          <inputField
            placeholder="******"
            :labelName="$t(`inputs.ConfirmNewPassword`)"
            type="password"
            v-model="confirmPassword"
            :errorMessage="
              errors.new_password_confirmation
                ? errors.new_password_confirmation[0]
                : ''
            "
          />
        </div>

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="changePassword"
            width="w-full red-bk"
            :title="$t(`pages.SetANewPassword`)"
          />

          <customButton
            @click="modelValue = false"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>

    <!--logout modal-->
    <DoneModal :modelValue="modelValueLogout" width="lg:w-[630px] w-full">
      <div
        class="flex-data flex justify-between items-center content-center gap-2 pb-3 border-b border-[#E7EDED] mb-5"
      >
        <h1 class="text-dark lg:text-xl text-base font-bold">
          {{ $t(`profile.logout`) }}
        </h1>

        <div
          @click.prevent="modelValueLogout = !modelValueLogout"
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

      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <p class="text-semiDark text-base font-bold mb-4 text-center">
          {{ $t(`profile.AreYouSureToLogout`) }}
        </p>

        <img
          src="/img/icons/logout-modal.svg"
          class="lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="logout"
            width="w-full red-bk"
            :title="$t(`profile.logout`)"
          />

          <customButton
            @click="modelValueLogout = false"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>

    <!--delete account modal-->
    <DoneModal
      :modelValue="modelValueDeleteAccount"
      width="lg:w-[630px] w-full"
    >
      <div
        class="flex-data flex justify-between items-center content-center gap-2 pb-3 border-b border-[#E7EDED] mb-5"
      >
        <h1 class="text-dark lg:text-xl text-base font-bold">
          {{ $t(`profile.deleteAccount`) }}
        </h1>

        <div
          @click.prevent="modelValueDeleteAccount = !modelValueDeleteAccount"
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

      <div
        class="contain w-full flex flex-col justify-center items-center content-center lg:gap-6 gap-4"
      >
        <img
          src="/img/icons/delete-account-modal.svg"
          class="lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        <p class="text-semiDark text-base font-bold mb-4 text-center">
          {{ $t(`profile.AreYouSureToDeleteAccount`) }}
        </p>

        <inputField
          placeholder="******"
          :labelName="$t(`inputs.password`)"
          type="password"
          v-model="password"
          :errorMessage="errors.password ? errors.password[0] : ''"
        />

        <div class="w-full grid grid-cols-2 gap-2">
          <customButton
            @click="deleteAccount"
            width="w-full red-bk"
            :title="$t(`profile.deleteAccount`)"
          />

          <customButton
            @click="modelValueDeleteAccount = false"
            width="w-full bubble-btn"
            :title="$t(`buttons.cancel`)"
          />
        </div>
      </div>
    </DoneModal>
  </div>
</template>

<script>
import { clearAuthToken } from "@/plugins/auth";
import DoneModal from "@/components/core/DoneModal.vue";
export default {
  layout: "topNav",
  scrollToTop: true,

  components: {
    DoneModal,
  },

  data() {
    return {
      modelValue: false,
      modelValueLogout: false,
      modelValueDeleteAccount: false,
      newPassword: "",
      confirmPassword: "",
      oldPassword: "",
      password: "",
      errors: {},
    };
  },

  computed: {
    uuid() {
      return this.$route.query.uuid;
    },
  },

  methods: {
    goBack() {
      this.$router.back();
    },

    async changePassword() {
      try {
        const payload = {
          uuid: this.uuid,
          old_password: this.oldPassword,
          new_password: this.newPassword,
          new_password_confirmation: this.confirmPassword,
        };

        if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
          this.$toast.error(this.$t("modal.fillAllFields"));
          return;
        }

        if (this.newPassword !== this.confirmPassword) {
          this.$toast.error(this.$t("modal.PasswordsNotMatch"));
          return;
        }

        const response = await this.$axios.post("/change-password", payload);

        if (response.data.status === true) {
          this.$toast.success(this.$t("modal.PasswordChangedSuccessfully"));
          this.modelValue = false;
          this.oldPassword = "";
          this.newPassword = "";
          this.confirmPassword = "";
          this.errors = {};
        } else {
          this.$toast.error(
            response.data.message || this.$t("modal.SomethingWentWrong")
          );
        }
      } catch (error) {
        console.error(error);
        if (error.response && error.response.data.errors) {
          this.errors = error.response.data.errors;
        } else {
          this.$toast.error(this.$t("modal.SomethingWentWrong"));
        }
      }
    },

    /** ✅ تسجيل الخروج */
    async logout() {
      clearAuthToken();
      this.$store.dispatch("auth/logout");

      // Redirect to login
      this.$router.push(this.localePath("/auth/login"));
    },

    /** ✅ حذف الحساب */
    async deleteAccount() {
      try {
        const payload = {
          uuid: this.uuid,
          password: this.password,
        };

        if (!this.password) {
          this.$toast.error(this.$t("modal.FillPasswordField"));
          return;
        }

        // استخدام data option لإرسال البيانات مع DELETE
        const response = await this.$axios.delete("/delete-account", {
          data: payload
        });

        if (response.data.status === true) {
          // عرض رسالة النجاح من الـ API أو رسالة افتراضية
          const successMessage = response.data.message || this.$t("profile.AccountDeleted");
          this.$toast.success(successMessage);

          // Clear token and logout
          clearAuthToken();
          this.$store.dispatch("auth/logout");

          this.modelValueDeleteAccount = false;

          this.$router.push(this.localePath("/auth/login"));
        } else {
          // عرض رسالة الفشل من الـ API
          const errorMessage = response.data.message || this.$t("modal.SomethingWentWrong");
          this.$toast.error(errorMessage);
        }
      } catch (error) {
        console.error(error);
        
        // عرض رسالة الخطأ من الـ API
        const errorMessage = error.response?.data?.message || error.message || this.$t("modal.SomethingWentWrong");
        this.$toast.error(errorMessage);
        
        // حفظ أخطاء الحقول
        if (error.response && error.response.data.errors) {
          this.errors = error.response.data.errors;
        }
      }
    },
  },
};
</script>

<style lang="scss"></style>
