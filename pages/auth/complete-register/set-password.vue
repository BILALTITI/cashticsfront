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
        {{ $t(`pages.SecureYourAccount`) }}
      </h1>
    </div>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <div class="steps grid grid-cols-3 gap-[10px] lg:mb-7 mb-4">
        <div class="step w-full h-[5px] bg-primary rounded-full"></div>

        <div class="step w-full h-[5px] bg-primary rounded-full"></div>

        <div class="step w-full h-[5px] bg-[#E4EDEA] rounded-full"></div>
      </div>

      <form @submit.prevent="submitData" class="flex flex-col gap-4">
        <inputField
          placeholder="******"
          :labelName="$t(`inputs.password`)"
          type="password"
          errorMessage=""
          v-model="newPassword"
        />

        <inputField
          placeholder="******"
          :labelName="$t(`inputs.ConfirmNewPassword`)"
          type="password"
          v-model="confirmPassword"
          :errorMessage="passwordMismatchError"
        />

        <!-- Password Match Indicator -->
        <div
          v-if="confirmPassword && newPassword === confirmPassword"
          class="flex items-center gap-2 text-green-600 text-sm"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clip-rule="evenodd"
            ></path>
          </svg>
          <span>{{ $t('register.PasswordsMatch') }}</span>
        </div>

        <!-- Form Validation Summary -->
        <div
          v-if="!isFormValid && (newPassword || confirmPassword)"
          class="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
        >
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clip-rule="evenodd"
              ></path>
            </svg>
            <span class="text-sm font-medium text-yellow-800">{{
              $t('register.CompleteRequirements')
            }}</span>
          </div>
          <ul class="text-xs text-yellow-700 space-y-1">
            <li v-if="!passwordRequirements.every(req => req.valid)">
              • {{ $t('register.FixPasswordRequirements') }}
            </li>
            <li v-if="confirmPassword && newPassword !== confirmPassword">
              • {{ $t('register.FixPasswordMismatch') }}
            </li>
            <li v-if="!newPassword || !confirmPassword">• {{ $t('register.FillBothFields') }}</li>
          </ul>
        </div>

        <div class="my-1 w-full">
          <p class="text-semiDark text-base font-normal mb-3">
            {{ $t(`register.PasswordMust`) }}
          </p>

          <div class="flex flex-col gap-2 ltr:pl-[20px] rtl:pr-[20px]">
            <div
              v-for="(requirement, index) in passwordRequirements"
              :key="index"
              class="flex items-center gap-2 text-sm"
              :class="requirement.valid ? 'text-green-600' : 'text-gray-500'"
            >
              <div class="w-4 h-4 flex items-center justify-center">
                <svg
                  v-if="requirement.valid"
                  class="w-4 h-4 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
                <svg v-else class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </div>
              <span>{{ requirement.text }}</span>
            </div>
          </div>

          <!-- Password Strength Indicator -->
          <div class="mt-4">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-sm text-gray-600">{{ $t('register.PasswordStrength') }}:</span>
              <span class="text-sm font-medium" :class="passwordStrength.color">{{
                passwordStrength.text
              }}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div
                class="h-2 rounded-full transition-all duration-300"
                :class="passwordStrength.color.replace('text-', 'bg-')"
                :style="{ width: passwordStrength.percentage + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <customButton
          width="w-full"
          :title="$t(`buttons.continue`)"
          :isLoading="isSubmitting"
          :disabled="!isFormValid"
        />
      </form>
    </div>
  </div>
</template>

<script>
export default {
  layout: `login`,
  scrollToTop: true,

  data() {
    return {
      isSubmitting: false,
      newPassword: '',
      confirmPassword: '',
    };
  },

  computed: {
    passwordRequirements() {
      const password = this.newPassword;
      return [
        {
          text: this.$t('register.PasswordReq1'),
          valid: password.length >= 8,
        },
        {
          text: this.$t('register.PasswordReq2'),
          valid: /[A-Z]/.test(password),
        },
        {
          text: this.$t('register.PasswordReq3'),
          valid: /[a-z]/.test(password),
        },
        {
          text: this.$t('register.PasswordReq4'),
          valid: /\d/.test(password),
        },
        {
          text: this.$t('register.PasswordReq5'),
          valid: /[@$!%*?&~#^_]/.test(password),
        },
      ];
    },

    passwordStrength() {
      const password = this.newPassword;
      if (!password) {
        return {
          text: this.$t('register.PasswordStrengthWeak'),
          color: 'text-gray-500',
          percentage: 0,
        };
      }

      const requirements = this.passwordRequirements;
      const validCount = requirements.filter(req => req.valid).length;
      const percentage = (validCount / requirements.length) * 100;

      if (percentage < 40) {
        return {
          text: this.$t('register.PasswordStrengthWeak'),
          color: 'text-red-500',
          percentage: 20,
        };
      } else if (percentage < 80) {
        return {
          text: this.$t('register.PasswordStrengthMedium'),
          color: 'text-yellow-500',
          percentage: 60,
        };
      } else {
        return {
          text: this.$t('register.PasswordStrengthStrong'),
          color: 'text-green-500',
          percentage: 100,
        };
      }
    },

    passwordMismatchError() {
      if (this.confirmPassword && this.newPassword !== this.confirmPassword) {
        return this.$t('messages.passwordMismatch') || 'كلمتا المرور غير متطابقتين';
      }
      return '';
    },

    isFormValid() {
      // Check if all password requirements are met
      const allRequirementsMet = this.passwordRequirements.every(req => req.valid);

      // Check if passwords match
      const passwordsMatch =
        this.newPassword === this.confirmPassword && this.confirmPassword !== '';

      // Check if both fields have values
      const bothFieldsFilled = this.newPassword !== '' && this.confirmPassword !== '';

      return allRequirementsMet && passwordsMatch && bothFieldsFilled;
    },
  },

  methods: {
    async submitData() {
      this.isSubmitting = true;

      // ✅ Regex للتحقق من تعقيد كلمة المرور
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

      // ✅ تحقق من الطول + التعقيد
      if (!passwordRegex.test(this.newPassword)) {
        this.$toast?.error(
          this.$t('messages.passwordWeak') ||
            'كلمة المرور يجب أن تحتوي على 8 أحرف على الأقل، حرف كبير، حرف صغير، رقم، ورمز خاص'
        );
        this.isSubmitting = false;
        return; // ⛔ وقف التنفيذ لو الباسورد مش مطابق
      }

      // ✅ تحقق من تطابق الباسورد مع التأكيد
      if (this.newPassword !== this.confirmPassword) {
        this.$toast?.error(this.$t('messages.passwordMismatch') || 'كلمتا المرور غير متطابقتين');
        this.isSubmitting = false;
        return;
      }

      // ✅ خزن بيانات الباسورد لو كله تمام
      const passwordData = {
        password: this.newPassword,
        password_confirmation: this.confirmPassword,
      };
      localStorage.setItem('register_step2', JSON.stringify(passwordData));

      // ✅ روح لصفحة social-links
      this.$router.push(this.localePath('/auth/complete-register/social-links'));
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath('/'));
      }
    },
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12), 0px -12px 32px rgba(112, 144, 176, 0.12);
}
</style>
