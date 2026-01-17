<template>
  <div class="lg:w-3/4 w-full mx-auto">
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
        class="w-full lg:h-[50px] h-[30px] p-1 bg-primary text-light rounded-full lg:text-base text-[8px] font-medium flex items-center content-center justify-center"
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
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center content-center justify-center"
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
      <form @submit.prevent="submitData" class="flex flex-col gap-4">
        <div
          class="w-full lg:p-5 bg-light lg:rounded-[20px] rounded-2xl py-5 px-4 border border-[#D7DCDC] flex flex-col gap-5"
        >
          <UploadImage
            :name="$t(`inputs.UploadConfirmationImage`)"
            @file-selected="handleImageSelection"
            :preview="image"
          />

          <!-- عرض رسالة خطأ الصورة -->
          <div v-if="errors.avatar" class="text-red-500 text-sm">
            {{ errors.avatar[0] }}
          </div>

          <div class="grid lg:grid-cols-2 grid-cols-1 gap-5">
            <inputField
              v-model="f_name"
              :placeholder="$t(`placeholder.WriteHere`)"
              :labelName="$t(`inputs.FirstName`)"
              type="text"
              :errorMessage="errors.f_name ? errors.f_name[0] : ''"
            />

            <inputField
              v-model="l_name"
              :placeholder="$t(`placeholder.WriteHere`)"
              :labelName="$t(`inputs.LastName`)"
              type="text"
              :errorMessage="errors.l_name ? errors.l_name[0] : ''"
            />
          </div>

          <inputField
            v-model="username"
            :placeholder="$t(`placeholder.EnterYourUserName`)"
            :labelName="$t(`inputs.UserName`)"
            type="text"
            icon="user"
            :errorMessage="errors.username ? errors.username[0] : ''"
          />

          <inputField
            v-model="email"
            :placeholder="$t(`placeholder.emailEx`)"
            :labelName="$t(`inputs.EmailAddress`)"
            type="email"
            icon="email"
            :errorMessage="errors.email ? errors.email[0] : ''"
          />

          <PhoneInput
            v-model="phone"
            :errorMessage="errors.phone ? errors.phone[0] : ''"
            @input="validateField('phone')"
            min="0"
            :labelName="$t(`inputs.PhoneNumber`)"
            :placeholder="$t(`placeholder.phoneEx`)"
          />

          <div class="form-group w-full relative">
            <label
              v-if="$t(`profile.bio`)"
              class="text-base font-light mb-2 block"
              :class="{ 'text-red-500': errors.Bio }"
            >
              {{ $t(`profile.bio`) }}
            </label>

            <textarea
              v-model="bio"
              :placeholder="$t(`placeholder.WriteHere`)"
              class="w-full h-[120px] rounded-[16px] resize-none p-3 text-dark font-normal placeholder:text-gray bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6]"
              :class="{ 'border-red-500': errors.Bio }"
            ></textarea>

            <p v-if="errors.Bio" class="text-red-500 text-sm mt-1">
              {{ errors.Bio[0] }}
            </p>
          </div>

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
import UploadImage from "@/components/core/UploadImage.vue";
import PhoneInput from "@/components/core/phone-input.vue";
export default {
  layout: "topNav",
  scrollToTop: true,

  components: { UploadImage, PhoneInput },

  data() {
    return {
      f_name: "",
      l_name: "",
      username: "",
      email: "",
      phone: "",
      image: "",
      bio: "",
      errors: {},
      isSubmitting: false,
      selectedImage: null,
      isLoading: true,
    };
  },

  computed: {
    uuid() {
      return this.$route.query.uuid;
    },
  },

  async mounted() {
    await this.fetchProfileData();
  },

  methods: {
    handleImageSelection(file) {
      this.selectedImage = file;
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },

    async fetchProfileData() {
      this.isLoading = true;
      try {
        const response = await this.$axios.$get(`/show/profile/${this.uuid}`);

        if (response.status && response.data) {
          const data = response.data;

          this.f_name = data.f_name || "";
          this.l_name = data.l_name || "";
          this.username = data.username || "";
          this.email = data.email || "";
          this.phone = data.phone || "";
          this.bio = data.bio || "";
          this.image = data.avatar || "";

          // إجبار تحديث الـ template
          this.$nextTick(() => {});
        } else {
          console.warn("No data returned from API");
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        this.isLoading = false; // إطفاء اللودر مهما حصل
      }
    },

    async submitData() {
      this.isSubmitting = true;
      try {
        const formData = new FormData();
        formData.append("f_name", this.f_name);
        formData.append("l_name", this.l_name);
        formData.append("username", this.username);
        formData.append("email", this.email);
        formData.append("phone", this.phone);
        formData.append("bio", this.bio || "");
        formData.append("uuid", this.uuid);

        if (this.selectedImage) {
          formData.append("avatar", this.selectedImage);
        }

        const response = await this.$axios.$post("/account-details", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (response.status) {
          this.$router.push(
            this.localePath({
              path: "/dashboard/profile",
              query: { uuid: this.uuid },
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
};
</script>
