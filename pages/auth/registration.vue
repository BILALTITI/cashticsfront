<template>
  <div class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4">
    <h1
      class="lg:text-3xl text-xl font-bold text-semiDark lg:mb-8 mb-5 flex items-center content-center justify-center gap-2 text-center"
    >
      {{ $t(`login.title`) }}

      <img
        src="/img/icons/hand.svg"
        loading="lazy"
        class="w-8 h-8 object-contain block"
        :alt="$t(`app.title`)"
      />
    </h1>

    <p class="text-base font-medium text-gray lg:mb-7 mb-4 text-center">
      {{ $t(`login.desc`) }}
    </p>

    <form @submit.prevent="submitData" class="flex flex-col gap-4">
      <div class="grid lg:grid-cols-2 grid-cols-1 gap-4">
        <inputField
          v-model="formData.f_name"
          :placeholder="$t(`inputs.FirstName`)"
          :labelName="$t(`inputs.FirstName`)"
          type="text"
          :errorMessage="errors.f_name"
          @input="validateField('f_name')"
        />

        <inputField
          v-model="formData.l_name"
          :placeholder="$t(`inputs.LastName`)"
          :labelName="$t(`inputs.LastName`)"
          type="text"
          :errorMessage="errors.l_name"
          @input="validateField('l_name')"
        />
      </div>

      <inputField
        v-model="formData.username"
        icon="user"
        :placeholder="$t(`placeholder.EnterYourUserName`)"
        :labelName="$t(`inputs.UserName`)"
        type="text"
        :errorMessage="errors.username"
        @input="validateField('username')"
      />

      <inputField
        v-model="formData.email"
        icon="email"
        :placeholder="$t(`placeholder.emailEx`)"
        :labelName="$t(`inputs.EmailAddress`)"
        type="email"
        :errorMessage="errors.email"
        @input="validateField('email')"
      />

      <PhoneInput
        v-model="formData.phone"
        :errorMessage="errors.phone"
        @input="validateField('phone')"
        min="0"
        :labelName="$t(`inputs.PhoneNumber`)"
        :placeholder="$t(`placeholder.phoneEx`)"
      />

      <CustomCheckbox class="my-1" :label="$t(`inputs.agreeTo`)" v-model="agreeTermsConditions">
        <button
          type="button"
          @click.prevent="openTermsModal"
          class="text-primary text-base font-bold hover:underline"
        >
          {{ $t(`pages.TermsConditions`) }}
        </button>
      </CustomCheckbox>

      <div v-if="errors.terms" class="text-red-500 text-sm mt-1">
        {{ errors.terms }}
      </div>

      <customButton
        width="w-full"
        :title="$t(`buttons.continue`)"
        :isLoading="isSubmitting"
        @click="submitData"
      />

      <nuxt-link
        :to="localePath({ path: '/auth/login' })"
        class="text-gray text-base font-normal block mt-3 text-center"
      >
        {{ $t(`pages.AlreadyHaveAnAccount`) }}

        <span class="text-primary text-base font-semibold">
          {{ $t(`pages.login`) }}
        </span>
      </nuxt-link>
    </form>

    <!-- Terms and Conditions Modal -->
    <div
      v-if="showTermsModal"
      class="fixed inset-0 z-[9999] flex items-center justify-center"
    >
      <!-- Overlay -->
      <div
        @click="closeTermsModal"
        class="absolute inset-0 bg-dark bg-opacity-70 transition-opacity"
      ></div>

      <!-- Modal Content -->
      <div
        class="relative bg-light lg:rounded-[20px] rounded-xl lg:max-w-[700px] max-w-[90%] w-full max-h-[80vh] overflow-hidden shadow-2xl animate-modal-in"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-5 border-b border-[#E7EDED]">
          <h2 class="lg:text-xl text-lg font-bold text-semiDark">
            {{ $t(`pages.TermsConditions`) }}
          </h2>
          <button
            @click="closeTermsModal"
            class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#666"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="p-5 overflow-y-auto max-h-[50vh]">
          <!-- Loading State -->
          <div v-if="termsLoading" class="flex items-center justify-center py-10">
            <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>

          <!-- Content -->
          <div
            v-else-if="decodedTermsContent"
            class="terms-content"
            v-html="decodedTermsContent"
          ></div>

          <!-- Error State -->
          <div v-else class="text-center py-10 text-gray">
            {{ $t(`errors.FailedToLoadTerms`) || 'فشل في تحميل الشروط والأحكام' }}
          </div>
        </div>

        <!-- Footer with Agree Button -->
        <div class="p-5 border-t border-[#E7EDED]">
          <button
            @click="acceptTerms"
            class="w-full py-3 px-6 bg-primary text-light text-base font-bold rounded-full hover:bg-opacity-90 transition-all duration-300"
          >
            {{ $t(`buttons.AgreeToTerms`) }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import PhoneInput from '@/components/core/phone-input.vue';
export default {
  layout: `login`,
  scrollToTop: true,
  components: {
    PhoneInput,
  },

  data() {
    return {
      agreeTermsConditions: false,
      isSubmitting: false,
      showTermsModal: false,
      termsLoading: false,
      termsContent: null,
      formData: {
        f_name: '',
        l_name: '',
        username: '',
        email: '',
        phone: '',
      },
      errors: {
        f_name: '',
        l_name: '',
        username: '',
        email: '',
        phone: '',
        terms: '',
      },
    };
  },

  methods: {
    async openTermsModal() {
      this.showTermsModal = true;
      document.body.style.overflow = 'hidden'; // Prevent background scroll
      
      // Fetch terms if not already loaded
      if (!this.termsContent) {
        await this.fetchTermsContent();
      }
    },

    closeTermsModal() {
      this.showTermsModal = false;
      document.body.style.overflow = ''; // Restore scroll
    },

    acceptTerms() {
      this.agreeTermsConditions = true;
      this.errors.terms = ''; // Clear any terms error
      this.closeTermsModal();
    },

    async fetchTermsContent() {
      this.termsLoading = true;
      try {
        const response = await this.$axios.$get('/terms-and-conditions');
        if (response.status && response.data) {
          this.termsContent = response.data;
        } else {
          this.termsContent = response;
        }
      } catch (error) {
        console.error('Failed to fetch terms:', error);
        this.termsContent = null;
      } finally {
        this.termsLoading = false;
      }
    },

    // Decode HTML entities and clean up the content
    decodeHtmlEntities(html) {
      if (!html) return '';
      
      // Remove <pre> wrapper tags
      let content = html.replace(/^<pre>|<\/pre>$/gi, '').trim();
      
      // Remove trailing <br> tags
      content = content.replace(/<br\s*\/?>\s*$/gi, '');
      
      // Create a textarea to decode HTML entities
      if (process.client) {
        const textarea = document.createElement('textarea');
        textarea.innerHTML = content;
        return textarea.value;
      }
      
      // Fallback for server-side: manual decode common entities
      return content
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ');
    },

    validateField(fieldName) {
      this.errors[fieldName] = '';

      switch (fieldName) {
        case 'f_name':
          if (!this.formData.f_name.trim()) {
            this.errors.f_name = this.$t(`errors.FirstName`);
          } else if (this.formData.f_name.length < 2) {
            this.errors.f_name = this.$t(`errors.FirstNameLength`);
          }
          break;

        case 'l_name':
          if (!this.formData.l_name.trim()) {
            this.errors.l_name = this.$t(`errors.LastName`);
          } else if (this.formData.l_name.length < 2) {
            this.errors.l_name = this.$t(`errors.LastNameLength`);
          }
          break;

        case 'username':
          if (!this.formData.username.trim()) {
            this.errors.username = this.$t(`errors.Username`);
          } else if (this.formData.username.length < 3) {
            this.errors.username = this.$t(`errors.UsernameLength`);
          } else if (!/^[a-zA-Z0-9_]+$/.test(this.formData.username)) {
            this.errors.username = this.$t(`errors.UsernameOnlyLettersNumbersUnderscore`);
          }
          break;

        case 'email':
          if (!this.formData.email.trim()) {
            this.errors.email = this.$t(`errors.Email`);
          } else if (!this.isValidEmail(this.formData.email)) {
            this.errors.email = this.$t(`errors.EmailValid`);
          }
          break;

        case 'phone':
          if (!this.formData.phone.trim()) {
            this.errors.phone = this.$t(`errors.Phone`);
          } else if (!this.isValidPhone(this.formData.phone)) {
            this.errors.phone = this.$t(`errors.PhoneValid`);
          }
          break;
      }
    },

    updatePhone(phoneData) {
      this.errors.phone = '';

      if (phoneData.phoneNumber) {
        // Store full phone number with country code
        this.formData.phone = phoneData.formatInternational || phoneData.phoneNumber;
      }

      if (!phoneData.phoneNumber) {
        this.errors.phone = this.$t(`errors.Phone`);
      } else if (!phoneData.isValid) {
        this.errors.phone = this.$t(`errors.PhoneValid`);
      }
    },

    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },

    isValidPhone(phone) {
      // التحقق من أن الرقم يبدأ بـ + ويحتوي على أرقام فقط وأن طوله مناسب
      const phoneRegex = /^\+[1-9]\d{8,14}$/;
      return phoneRegex.test(phone);
    },

    validateForm() {
      this.validateField('f_name');
      this.validateField('l_name');
      this.validateField('username');
      this.validateField('email');
      this.validateField('phone');

      if (!this.agreeTermsConditions) {
        this.errors.terms = this.$t(`errors.TermsConditions`);
      } else {
        this.errors.terms = '';
      }

      return !Object.values(this.errors).some(error => error !== '');
    },

    async submitData() {
      // Check if required fields are filled
      if (!this.validateForm()) {
        return;
      }

      this.isSubmitting = true;

      console.log('Sending data to /register-step-one:', this.formData);

      try {
        // Get client timezone
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        
        // Send data to /register-step-one endpoint
        const response = await this.$axios.post('/register-step-one', {
          ...this.formData,
          timezone: timezone,
        });

        console.log('Response:', response.data);

        if (response.data?.message) {
          this.$toast?.success(response.data.message);
        } else {
          this.$toast?.success(this.$t('messages.registrationSuccess') || 'تم التسجيل بنجاح');
        }

        localStorage.setItem('register_email', this.formData.email);

        // Navigate to the next step
        this.$router.push(
          this.localePath({
            path: '/auth/otp',
            query: { source: 'register' },
          })
        );
      } catch (error) {
        console.error('Registration error:', error);

        if (error.response) {
          const errorData = error.response.data;

          // Handle field-specific errors from backend
          if (errorData.errors) {
            Object.keys(errorData.errors).forEach(field => {
              if (this.errors.hasOwnProperty(field)) {
                this.errors[field] = errorData.errors[field][0] || errorData.errors[field];
              }
            });
          }

          // // Show general error
          // this.$toast?.error(
          //   errorData.message || "Registration failed. Please try again."
          // );
        } else {
          this.$toast?.error('Network error. Please check your connection.');
        }
      } finally {
        this.isSubmitting = false;
      }
    },
  },

  beforeDestroy() {
    // Clean up scroll lock if component is destroyed while modal is open
    document.body.style.overflow = '';
  },

  computed: {
    homeData() {
      return this.$store.getters['home/getHomeData'];
    },
    decodedTermsContent() {
      if (!this.termsContent?.content) return '';
      return this.decodeHtmlEntities(this.termsContent.content);
    },
  },

  head() {
    return { title: this.$t(`pages.registration`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12), 0px -12px 32px rgba(112, 144, 176, 0.12);
}

// Modal animation
@keyframes modal-in {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-modal-in {
  animation: modal-in 0.25s ease-out forwards;
}

// Terms content styles
.terms-content {
  line-height: 1.7;
  
  // Override any max-width from API content
  section {
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  
  // Handle pre tags that might be in content
  pre {
    white-space: pre-wrap;
    word-wrap: break-word;
    background: transparent;
    padding: 0;
    margin: 0;
    font-family: inherit;
  }
  
  h1, h2, h3, h4, h5, h6 {
    color: #141414;
    font-weight: 600;
    margin-top: 1.5em;
    margin-bottom: 0.5em;
  }
  
  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.25rem; }
  h3 { font-size: 1.125rem; }
  
  p {
    margin-bottom: 1em;
  }
  
  ul, ol {
    padding-inline-start: 1.5em;
    margin-bottom: 1em;
  }
  
  li {
    margin-bottom: 0.5em;
  }
  
  a {
    color: var(--primary);
    text-decoration: underline;
  }
  
  img {
    max-width: 100%;
    height: auto;
  }
}
</style>
