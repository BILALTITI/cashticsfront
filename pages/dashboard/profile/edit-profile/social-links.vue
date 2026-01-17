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
            query: { uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center justify-center"
      >
        {{ $t(`profile.AccountDetails`) }}
      </nuxt-link>

      <nuxt-link
        :to="
          localePath({
            path: '/dashboard/profile/edit-profile/personal-details',
            query: { uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-transparent text-gray rounded-full lg:text-base text-[9px] font-medium flex items-center justify-center"
      >
        {{ $t(`profile.PersonalDetails`) }}
      </nuxt-link>

      <nuxt-link
        :to="
          localePath({
            path: '/dashboard/profile/edit-profile/social-links',
            query: { uuid },
          })
        "
        class="w-full lg:h-[50px] h-[30px] p-1 bg-primary text-light rounded-full lg:text-base text-[9px] font-medium flex items-center justify-center"
      >
        {{ $t(`profile.SocialLinks`) }}
      </nuxt-link>
    </div>

    <div v-if="isLoading" class="flex justify-center py-10">
      <CustomLoader />
    </div>

    <div v-else>
      <!-- Form -->
      <form class="flex flex-col gap-4" @submit.prevent="submitData">
        <div
          v-for="platform in platforms"
          :key="platform.key"
          class="grid grid-cols-3 gap-3"
        >
          <div class="col-start-1 col-end-3">
            <inputField
              :key="`${platform.key}-link`"
              v-model="socialLinks[platform.key].link"
              :placeholder="$t(`placeholder.enterLinkHere`)"
              :labelName="$t(`inputs.${platform.key}`)"
              :icon="platform.icon"
              type="url"
              :errorMessage="
                errors[`social_links.${platform.key}.social_link`]
                  ? errors[`social_links.${platform.key}.social_link`][0]
                  : ''
              "
            />
          </div>

          <div class="col-start-3 col-end-4">
            <div class="form-group w-full relative">
              <label class="text-base font-light mb-2 block">
                {{ $t(`inputs.followerNo`) }}
              </label>
              <input
                :key="`${platform.key}-followers`"
                v-model="socialLinks[platform.key].followers"
                @input="validateFollowers(platform.key, $event)"
                @keypress="preventInvalidChars($event)"
                :placeholder="`00`"
                type="text"
                inputmode="numeric"
                pattern="[0-9kmKM.]*"
                class="w-full h-[48px] rounded-full px-3 text-dark font-normal placeholder:text-gray bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6]"
                :class="{
                  'border-red-500':
                    errors[`social_links.${platform.key}.followers_numbers`],
                }"
              />
              <p
                v-if="errors[`social_links.${platform.key}.followers_numbers`]"
                class="text-red-500 text-sm mt-1"
              >
                {{
                  errors[`social_links.${platform.key}.followers_numbers`][0]
                }}
              </p>
            </div>
          </div>
        </div>

        <customButton
          width="w-full"
          class="mt-2"
          :title="$t(`buttons.SaveChanges`)"
          :isLoading="isSubmitting"
          type="submit"
        />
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
      isSubmitting: false,
      errors: {},

      platforms: [
        { key: "instagram", icon: "instagram" },
        { key: "tiktok", icon: "tiktok" },
        { key: "snapchat", icon: "snapchat" },
        { key: "youtube", icon: "youtube" },
        { key: "facebook", icon: "facebook" },
        { key: "twitter", icon: "x" },
      ],

      socialLinks: {
        instagram: { link: "", followers: "" },
        tiktok: { link: "", followers: "" },
        snapchat: { link: "", followers: "" },
        youtube: { link: "", followers: "" },
        facebook: { link: "", followers: "" },
        twitter: { link: "", followers: "" },
      },
      isLoading: true,
    };
  },

  computed: {
    uuid() {
      return this.$route.query.uuid;
    },
  },

  async mounted() {
    console.log("Component mounted, UUID:", this.uuid);
    console.log("Platforms:", this.platforms);
    console.log("Initial socialLinks:", this.socialLinks);

    try {
      await this.fetchProfileData();
      console.log("fetchProfileData completed");
    } catch (error) {
      console.error("Error in mounted:", error);
    }
  },

  watch: {
    socialLinks: {
      handler(newVal) {
        console.log("Social links changed:", newVal);
      },
      deep: true,
    },
  },

  methods: {
    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },

    // ✅ منع الحروف غير المسموحة أثناء الكتابة
    preventInvalidChars(event) {
      const char = event.key;
      // السماح فقط بالأرقام والنقطة و k و m
      const allowedChars = /[0-9.kKmM]/;

      // منع أي حرف غير مسموح
      if (!allowedChars.test(char) && !event.ctrlKey && !event.metaKey) {
        // السماح بمفاتيح التحكم (Backspace, Delete, Arrow keys, etc.)
        if (
          ![
            "Backspace",
            "Delete",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Tab",
            "Enter",
          ].includes(char)
        ) {
          event.preventDefault();
        }
      }
    },

    // ✅ التحقق من إدخال عدد المتابعين (أرقام فقط + k و m)
    validateFollowers(platformKey, event) {
      const input = event.target;
      let value = input.value;

      // السماح فقط بالأرقام والنقطة و k و m (صغيرة أو كبيرة)
      // منع أي حروف أخرى تماماً
      value = value.replace(/[^0-9.kKmM]/g, "");

      // السماح بـ k أو m مرة واحدة فقط في النهاية
      const hasK = /[kK]/.test(value);
      const hasM = /[mM]/.test(value);

      if (hasK && hasM) {
        // إذا كان فيه k و m معاً، احتفظ بالأول فقط
        if (value.indexOf("k") !== -1 || value.indexOf("K") !== -1) {
          value = value.replace(/[mM]/g, "");
        } else {
          value = value.replace(/[kK]/g, "");
        }
      }

      // تحويل k و m لصغيرة
      value = value.replace(/[kK]/g, "k");
      value = value.replace(/[mM]/g, "m");

      // تحديث القيمة
      this.socialLinks[platformKey].followers = value;
      input.value = value;
    },

    // ✅ جلب بيانات السوشيال ميديا
    async fetchProfileData() {
      this.isLoading = true;
      try {
        console.log("=== fetchProfileData START ===");
        console.log("Fetching social media data for UUID:", this.uuid);

        if (!this.uuid) {
          console.error("No UUID found!");
          return;
        }

        const response = await this.$axios.$get(`/show/profile/${this.uuid}`);
        console.log("Profile API response:", response);

        if (response.status && response.data) {
          const data = response.data;
          console.log("Profile data:", data);

          // جلب السوشيال ميديا
          const socialMedia = data.social_media || [];
          console.log("Social media data:", socialMedia);
          console.log("Social media length:", socialMedia.length);

          // تحديث كل platform
          this.platforms.forEach((platform) => {
            const key = platform.key;
            console.log(`\n--- Processing platform: ${key} ---`);

            // البحث باستخدام social_name
            const socialItem = socialMedia.find((item) => {
              const match = item.social_name?.toLowerCase() === key;
              console.log(`Checking item:`, item, `Match:`, match);
              return match;
            });

            if (socialItem) {
              console.log(`✅ Found data for ${key}:`, socialItem);

              // تحديث القيم
              this.socialLinks[key].link = socialItem.social_link || "";
              this.socialLinks[key].followers =
                socialItem.followers_numbers || "";

              console.log(`✅ Updated ${key}:`, {
                link: this.socialLinks[key].link,
                followers: this.socialLinks[key].followers,
              });
            } else {
              console.log(`❌ No data found for ${key}`);
              // إعادة تعيين القيم الفارغة
              this.socialLinks[key].link = "";
              this.socialLinks[key].followers = "";
            }
          });

          console.log("\n=== Final socialLinks state ===");
          console.log("Social links updated:", this.socialLinks);

          // إجبار تحديث الـ template
          this.$nextTick(() => {
            console.log("\n=== DOM updated, checking form values ===");
            Object.keys(this.socialLinks).forEach((platform) => {
              console.log(`${platform}:`, this.socialLinks[platform]);
            });
          });
        } else {
          console.warn("❌ No data returned from API");
          console.warn("Response:", response);
        }

        console.log("=== fetchProfileData END ===");
      } catch (error) {
        console.error("❌ Error fetching social media data:", error);
      } finally {
        this.isLoading = false;
      }
    },

    // ✅ تحويل عدد المتابعين من k/m إلى رقم صحيح
    convertFollowersToNumber(followers) {
      if (!followers || followers === "") {
        return null;
      }

      const value = followers.toString().trim().toLowerCase();

      // إذا كان فيه k
      if (value.includes("k")) {
        const num = parseFloat(value.replace("k", ""));
        if (!isNaN(num)) {
          return Math.floor(num * 1000); // ضرب في 1000 وتحويل لـ int
        }
      }

      // إذا كان فيه m
      if (value.includes("m")) {
        const num = parseFloat(value.replace("m", ""));
        if (!isNaN(num)) {
          return Math.floor(num * 1000000); // ضرب في مليون وتحويل لـ int
        }
      }

      // إذا كان رقم عادي
      const num = parseFloat(value);
      if (!isNaN(num)) {
        return Math.floor(num); // تحويل لـ int
      }

      return null;
    },

    // ✅ حفظ البيانات
    async submitData() {
      console.log("Submitting social links data...");
      console.log("Form values:", this.socialLinks);

      this.isSubmitting = true;
      this.errors = {};

      try {
        const formData = new FormData();
        formData.append("uuid", this.uuid);

        Object.keys(this.socialLinks).forEach((platform) => {
          const link = this.socialLinks[platform].link;
          const followers = this.socialLinks[platform].followers;

          // تحويل عدد المتابعين من k/m إلى رقم صحيح
          const followersNumber = this.convertFollowersToNumber(followers);

          console.log(`Adding ${platform}:`, {
            link,
            originalFollowers: followers,
            convertedFollowers: followersNumber,
          });

          formData.append(`social_links[${platform}][social_link]`, link);

          // إرسال الرقم كـ int (أو null إذا كان فارغ)
          if (followersNumber !== null) {
            formData.append(
              `social_links[${platform}][followers_numbers]`,
              followersNumber
            );
          } else {
            formData.append(`social_links[${platform}][followers_numbers]`, "");
          }
        });

        console.log("FormData prepared, sending request...");
        const response = await this.$axios.$post("/social-links", formData);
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
  },
};
</script>
