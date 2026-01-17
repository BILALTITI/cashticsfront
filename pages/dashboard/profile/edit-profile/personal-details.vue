<template>
  <div class="lg:w-3/4 w-full mx-auto">
    <!-- Header -->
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
        {{ $t(`home.EditAccount`) }}
      </h1>
    </div>

    <!-- Navigation Tabs -->
    <div
      class="grid grid-cols-3 p-1 gap-2 rounded-full border border-[#E7EDED] lg:mb-8 mb-4"
    >
      <nuxt-link
        :to="
          localePath({
            path: '/dashboard/profile/edit-profile',
            query: { uuid: $route.query.uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`profile.AccountDetails`) }}
      </nuxt-link>

      <nuxt-link
        :to="
          localePath({
            path: '/dashboard/profile/edit-profile/personal-details',
            query: { uuid: $route.query.uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-primary text-light rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`profile.PersonalDetails`) }}
      </nuxt-link>

      <nuxt-link
        :to="
          localePath({
            path: '/dashboard/profile/edit-profile/social-links',
            query: { uuid: $route.query.uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
      >
        {{ $t(`profile.SocialLinks`) }}
      </nuxt-link>
    </div>

    <div v-if="isLoading" class="flex justify-center py-10">
      <CustomLoader />
    </div>

    <div v-else>
      <!-- Form -->
      <form @submit.prevent="submitData" class="flex flex-col gap-4">
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC] flex flex-col gap-5"
        >
          <!-- Gender -->
          <formSelect
            id="gender"
            :label="$t(`inputs.gender`)"
            :placeholder="$t(`placeholder.select`)"
            :options="gender"
            v-model="selectedGender"
            errorMessage=""
          />

          <!-- Birth Date -->
          <inputField
            :placeholder="$t(`inputs.DateOfBirth`)"
            :labelName="$t(`inputs.DateOfBirth`)"
            type="date"
            v-model="birthDate"
            errorMessage=""
          />

          <!-- Country -->
          <formSelect
            id="country"
            :label="$t(`inputs.Country`)"
            :placeholder="$t(`placeholder.select`)"
            :options="countries"
            v-model="selectedCountry"
            @input="onCountryChange"
            errorMessage=""
          />

          <!-- City -->
          <formSelect
            id="city"
            :label="$t(`inputs.city`)"
            :placeholder="$t(`placeholder.select`)"
            :options="cities"
            v-model="selectedCity"
            errorMessage=""
          />

          <!-- Submit -->
          <div
            class="lg:col-start-1 lg:col-end-3 w-full pt-6 border-t border-[#E7EDED] flex justify-end"
          >
            <customButton
              width="bubble-btn lg:w-[175px] w-[120px]"
              :title="$t('buttons.SaveChanges')"
              :isLoading="isSubmitting"
              type="submit"
            />
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  layout: "topNav",
  scrollToTop: true,

  data() {
    return {
      gender: [
        { value: "male", name: "Male" },
        { value: "female", name: "Female" },
      ],
      countries: [],
      cities: [],
      selectedGender: "",
      birthDate: "",
      selectedCountry: null,
      selectedCity: null,
      errors: {},
      isSubmitting: false,
      isLoading: true,
    };
  },

  computed: {
    uuid() {
      return this.$route.query.uuid;
    },
  },

  async mounted() {
    await this.fetchCountries();
    await this.fetchProfileData();
  },

  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },

    // ✅ جلب بيانات البروفايل
    async fetchProfileData() {
      this.isLoading = true;
      try {
        const response = await this.$axios.$get(`/show/profile/${this.uuid}`);
        console.log(response.data);
        if (response.status && response.data) {
          const data = response.data;

          this.selectedGender =
            (data.gender &&
              this.gender.find((g) => g.value === data.gender.toLowerCase())) ||
            "";
          this.birthDate = data.birth_of_date || "";

          console.log("Basic fields set:", {
            gender: this.selectedGender,
            birthDate: this.birthDate,
          });

          // تحديد الدولة والمدينة
          if (data.country && this.countries.length > 0) {
            const country = this.countries.find(
              (c) => c.id === data?.country.id
            );

            if (country) {
              this.selectedCountry = country;
              this.cities = country.cities.map((city) => ({
                id: city.id,
                name: city.name,
              }));
              console.log("Cities loaded:", this.cities);

              if (data.city) {
                const city = this.cities.find(
                  (city) => city.id === data?.city?.id
                );
                if (city) {
                  this.selectedCity = city;
                }
              }
            }
          }
        } else {
          console.warn("No data returned from API");
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        this.isLoading = false;
      }
    },

    // ✅ حفظ البيانات
    async submitData() {
      this.isSubmitting = true;
      try {
        // استخراج قيمة gender إذا كان object
        const genderValue =
          typeof this.selectedGender === "object" &&
          this.selectedGender !== null
            ? this.selectedGender.value
            : this.selectedGender;

        const payload = {
          uuid: this.uuid,
          gender: genderValue,
          birth_of_date: this.birthDate,
          country_id: this.getCountryId(this.selectedCountry),
          city_id: this.getCityId(this.selectedCity),
        };

        console.log("Payload:", payload);

        const response = await this.$axios.$post("/personal-details", payload);
        console.log("Submit response:", response);

        if (response.status) {
          // عرض رسالة النجاح من الـ API أو رسالة افتراضية
          const successMessage =
            response.message ||
            response.data?.message ||
            this.$t("messages.UpdatedSuccessfully");
          this.$toast?.success(successMessage);

          this.$router.push(
            this.localePath({
              path: "/dashboard/profile",
              query: { uuid: this.uuid },
            })
          );
        } else {
          // عرض رسالة الفشل من الـ API
          const errorMessage =
            response.message || response.data?.message || "حدث خطأ أثناء الحفظ";
          this.$toast?.error(errorMessage);
        }
      } catch (error) {
        console.error("Submit error:", error);

        // عرض رسالة الخطأ من الـ API
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "حدث خطأ أثناء الحفظ";
        this.$toast?.error(errorMessage);

        // حفظ أخطاء الحقول
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors;
        }
      } finally {
        this.isSubmitting = false;
      }
    },

    // ✅ جلب الدول
    async fetchCountries() {
      try {
        console.log("Fetching countries...");
        const res = await this.$axios.$get("/countries");
        console.log("Countries API response:", res);

        if (res.status) {
          this.countries = res.data.map((c) => ({
            id: c.id,
            name: `${c.emoji} ${c.name}`,
            cities: c.cities || [],
          }));
          console.log("Countries mapped:", this.countries);
        }
      } catch (e) {
        console.error("Error fetching countries:", e);
        this.$toast?.error("Failed to load countries");
      }
    },

    // ✅ لما تختار دولة
    onCountryChange() {
      console.log("Country changed to:", this.selectedCountry);

      const selected = this.selectedCountry;
      console.log("Selected country object:", selected);

      if (selected && selected.cities) {
        this.cities = selected.cities.map((city) => ({
          id: city.id,
          name: city.name,
        }));
        console.log("Cities updated:", this.cities);
      } else {
        this.cities = [];
        console.log("No cities found for country");
      }

      this.selectedCity = null;
    },

    // ✅ Helper لإرجاع ID
    getCountryId(country) {
      return typeof country === "object" ? country.id : parseInt(country);
    },
    getCityId(city) {
      return typeof city === "object" ? city.id : parseInt(city);
    },
  },
};
</script>
