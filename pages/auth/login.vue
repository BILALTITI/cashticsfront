<template>
  <div class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4">
    <h1
      class="lg:text-3xl text-xl font-bold text-semiDark lg:mb-8 mb-5 flex items-center justify-center gap-2 text-center"
    >
      {{ $t(`login.title`) }}
      <img
        src="/img/icons/hand.svg"
        loading="lazy"
        class="w-8 h-8 object-contain"
        :alt="$t(`app.title`)"
      />
    </h1>

    <p class="text-base font-medium text-gray lg:mb-7 mb-4 text-center">
      {{ $t(`login.desc`) }}
    </p>

    <form @submit.prevent="submitData" class="flex flex-col gap-4">
      <!-- حقل الإيميل -->
      <inputField
        icon="email"
        :placeholder="$t(`placeholder.emailEx`)"
        :labelName="$t(`inputs.EmailAddress`)"
        type="email"
        v-model="email"
        :errorMessage="errors.email ? errors.email[0] : ''"
      />

      <!-- حقل الباسورد -->
      <inputField
        placeholder="******"
        :labelName="$t(`inputs.password`)"
        type="password"
        v-model="password"
        :errorMessage="errors.password ? errors.password[0] : ''"
      />

      <!-- تذكّرني + نسيت كلمة السر -->
      <div class="flex justify-between gap-3 py-1">
        <CustomCheckbox :label="$t(`inputs.RememberMe`)" v-model="rememberMe" />
        <nuxt-link
          :to="localePath('/auth/rest-password')"
          class="text-primary text-base font-medium"
        >
          {{ $t(`pages.forgetPassword`) }} ?
        </nuxt-link>
      </div>

      <!-- زر تسجيل الدخول -->
      <customButton width="w-full" :title="$t(`pages.login`)" :isLoading="loading" />

      <!-- رابط التسجيل -->
      <nuxt-link
        :to="localePath('/auth/registration')"
        class="text-gray text-base font-normal mt-3 text-center"
      >
        {{ $t(`pages.DonThaveanaccount`) }}
        <span class="text-primary font-semibold">
          {{ $t(`pages.RegisterNow`) }}
        </span>
      </nuxt-link>
    </form>
  </div>
</template>

<script>
import { setAuthToken } from '@/plugins/auth';

export default {
  layout: `login`,
  scrollToTop: true,

  data() {
    return {
      email: '',
      password: '',
      rememberMe: true,
      loading: false,
      errors: {},
    };
  },

  methods: {
    async submitData() {
      this.loading = true;
      this.errors = {};

      try {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const response = await this.$axios.post('/login', {
          email: this.email,
          password: this.password,
          timezone: timezone,
        });

        // ✅ التوكن موجود داخل data.data.token
        const token = response.data?.data?.token;

        if (token) {
          console.log('🔑 Login successful, token:', token.substring(0, 20) + '...');
          setAuthToken(token);

          // Save token and user data to store
          this.$store.dispatch('auth/setToken', token);
          this.$store.dispatch('auth/setUser', response.data.data.user);

          this.$toast.success(this.$t('messages.loginSuccess'));
          this.$router.push(this.localePath('/dashboard'));
        } else {
          // لو مفيش توكن بس في أخطاء
          if (response.data.errors) {
            this.errors = response.data.errors;
          }
          this.$toast.error(response.data.message || this.$t('messages.loginFailed'));
        }
      } catch (error) {
        const errorData = error.response?.data;
        const errorDetails = errorData?.errors;

        // ✅ معالجة حالة verify_otp - المستخدم محتاج يتحقق من الإيميل
        if (errorDetails?.step_name === 'verify_otp') {
          // حفظ الإيميل في localStorage علشان صفحة OTP تستخدمه
          localStorage.setItem('register_email', errorDetails.email || this.email);
          localStorage.setItem('user_id', errorDetails.user_id);
          
          // عرض الرسالة للمستخدم
          this.$toast.info(errorData.message || errorDetails.message);
          
          // التوجيه لصفحة OTP مع source=register
          this.$router.push(
            this.localePath({
              path: '/auth/otp',
              query: { source: 'register' },
            })
          );
          return;
        }

        // ✅ معالجة حالة complete_registration - المستخدم محتاج يكمل بياناته
        if (errorDetails?.step_name === 'complete_registration') {
          // حفظ البيانات في localStorage
          localStorage.setItem('register_email', errorDetails.email || this.email);
          localStorage.setItem('user_id', errorDetails.user_id);
          
          // عرض الرسالة للمستخدم
          this.$toast.info(errorData.message || errorDetails.message);
          
          // التوجيه لصفحة إكمال التسجيل
          this.$router.push(this.localePath('/auth/complete-register'));
          return;
        }

        // ✅ أي أخطاء تانية
        if (errorDetails) {
          this.errors = errorDetails;
        }
        if (errorData?.message) {
          this.$toast.error(errorData.message);
        }
      } finally {
        this.loading = false;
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
