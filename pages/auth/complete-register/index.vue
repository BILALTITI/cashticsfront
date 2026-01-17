<template>
  <div>
    <div class="flex items-center content-center gap-4 lg:mb-8 mb-5">
      <!-- <button @click="goBack()" class="w-[40px] h-[40px] flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain block rtl:-scale-x-100"
        />
      </button> -->
      <h1 class="lg:text-3xl text-xl font-bold text-semiDark -mt-1">
        {{ $t(`pages.personalDetails`) }}
      </h1>
    </div>

    <div
      class="w-full lg:py-10 lg:px-6 bg-light lg:rounded-[32px] rounded-2xl login-shape py-5 px-4"
    >
      <div class="steps grid grid-cols-3 gap-[10px] lg:mb-7 mb-4">
        <div class="step w-full h-[5px] bg-primary rounded-full"></div>
        <div class="step w-full h-[5px] bg-[#E4EDEA] rounded-full"></div>
        <div class="step w-full h-[5px] bg-[#E4EDEA] rounded-full"></div>
      </div>

      <form @submit.prevent="submitData" class="flex flex-col gap-4">
        <formSelect
          id="gender"
          :label="$t(`inputs.gender`)"
          :placeholder="$t(`placeholder.select`)"
          :options="gender"
          v-model="selectedGender"
          errorMessage=""
        />

        <inputField
          :placeholder="$t(`inputs.DateOfBirth`)"
          :labelName="$t(`inputs.DateOfBirth`)"
          type="date"
          v-model="birthDate"
          errorMessage=""
        />

        <formSelect
          id="country"
          :label="$t(`inputs.Country`)"
          :placeholder="$t(`placeholder.select`)"
          :options="countries"
          v-model="selectedCountry"
          @input="onCountryChange"
          errorMessage=""
        />

        <formSelect
          id="city"
          :label="$t(`inputs.city`)"
          :placeholder="$t(`placeholder.select`)"
          :options="cities"
          v-model="selectedCity"
          :disabled="!selectedCountry"
          errorMessage=""
        />

        <customButton
          width="w-full"
          class="mt-2"
          :title="$t(`buttons.continue`)"
          :isLoading="isSubmitting"
          :disabled="!isFormValid"
          type="submit"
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
      gender: [
        { value: 'male', name: 'Male' },
        { value: 'female', name: 'Female' },
      ],
      countries: [],
      cities: [],
      selectedGender: '',
      birthDate: '',
      selectedCountry: '',
      selectedCity: '',
    };
  },

  computed: {
    isFormValid() {
      return (
        this.selectedGender &&
        this.birthDate &&
        this.selectedCountry &&
        this.selectedCity
      );
    },
  },

  methods: {
    // ✅ API إرسال البيانات
    async submitData() {
      // ✅ تحقق من إدخال كل البيانات
      if (!this.isFormValid) {
        this.$toast?.error(
          this.$i18n?.locale === 'ar'
            ? 'يرجى ملء جميع الحقول'
            : 'Please fill all fields'
        );
        return;
      }

      // جمع البيانات
      const personalData = {
        user_id: localStorage.getItem('user_id'),
        gender: this.selectedGender.value || this.selectedGender,
        birth_of_date: this.birthDate,
        country_id: this.getCountryId(this.selectedCountry),
        city_id: this.getCityId(this.selectedCity),
      };

      // ✅ خزن البيانات في localStorage
      localStorage.setItem('register_step1', JSON.stringify(personalData));

      // ✅ روح للصفحة اللي بعدها set-password
      this.$router.push(this.localePath('/auth/complete-register/set-password'));
    },

    // ✅ جلب الدول من API
    async fetchCountries() {
      try {
        const res = await this.$axios.get('/countries');
        if (res.data?.status) {
          this.countries = res.data.data.map(c => ({
            id: c.id,
            name: `${c.emoji} ${c.name}`,
            cities: c.cities,
          }));
        }
      } catch (e) {
        this.$toast?.error('Failed to load countries');
      }
    },

    // ✅ لما تختار دولة
    onCountryChange() {
      const selected =
        typeof this.selectedCountry === 'object'
          ? this.selectedCountry
          : this.countries.find(c => c.id === parseInt(this.selectedCountry));

      console.log('Selected Country:', selected);

      this.cities = selected?.cities
        ? selected.cities.map(city => ({
            id: city.id,
            name: city.name,
          }))
        : [];
      this.selectedCity = '';
    },

    // ✅ Helper لإرجاع ID من object أو value
    getCountryId(country) {
      return typeof country === 'object' ? country.id : parseInt(country);
    },
    getCityId(city) {
      return typeof city === 'object' ? city.id : parseInt(city);
    },

    goBack() {
      if (window.history.length > 1) window.history.back();
      else this.$router.push(this.localePath('/'));
    },
  },

  async mounted() {
    await this.fetchCountries();
  },

  head() {
    return { title: this.$t(`pages.personalDetails`) };
  },
};
</script>

<style lang="scss">
.login-shape {
  box-shadow: 0px 12px 32px rgba(112, 144, 176, 0.12), 0px -12px 32px rgba(112, 144, 176, 0.12);
}
</style>
