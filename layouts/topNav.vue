<template>
  <div>
    <div
      class="top-nav w-full lg:py-5 py-3 lg:px-8 px-4 bg-[#FDFFFF] fixed top-0 left-0 flex justify-between items-center content-center lg:border-b-0 border-b border-[#E7EDED] z-50"
    >
      <nuxt-link
        :to="localePath({ path: `/dashboard` })"
        class="lg:w-[198px] w-[150px] h-[40px] flex"
      >
        <img
          src="/img/logo/logo.svg"
          class="w-full h-full object-contain block"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </nuxt-link>

      <div class="flex items-center content-center lg:gap-3 gap-1">
        <nuxt-link
          :to="localePath({ path: `/dashboard/notifications` })"
          class="w-10 h-10 flex"
        >
          <img
            src="/img/side-nav/notification.svg"
            class="w-full h-full object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </nuxt-link>

        <div class="contain lg:px-3 px-1 border-x border-[#E7EDED]">
          <nuxt-link
            :to="localePath({ path: `/dashboard/wallet` })"
            class="lg:w-[130px] w-10 h-10 flex items-center content-center gap-2 p-1 rounded-full border border-[#E7EDED]"
          >
            <img
              src="/img/side-nav/wallet.svg"
              class="w-8 h-8 object-contain block"
              loading="lazy"
              :alt="$t(`app.title`)"
            />

            <span
              class="text-primary text-base font-bold ltr:pl-2 rtl:pr-2 ltr:border-l rtl:border-r border-[#E7EDED] lg:block hidden"
            >
              {{ $t(`sideNav.Wallet`) }}
            </span>
          </nuxt-link>
        </div>

        <nuxt-link
          :to="
            localePath({
              path: `/dashboard/profile`,
              query: {
                type: $store.getters['auth/getUser']
                  ? $store.getters['auth/getUser'].type
                  : '',
                uuid: $store.getters['auth/getUser']
                  ? $store.getters['auth/getUser'].uuid
                  : '',
              },
            })
          "
          class="lg:w-fit w-10 h-10 flex items-center content-center gap-2 p-2 rounded-full border border-[#E7EDED]"
        >
          <span class="text-primary text-lg font-medium lg:block hidden">
            {{ userDisplayName }}
          </span>
          <img
            src="/img/side-nav/user.svg"
            class="w-6 h-6 object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </nuxt-link>
      </div>
    </div>

    <main class="w-full lg:pt-[100px] pt-[80px] pb-[40px]">
      <div class="container">
        <nuxt />
      </div>
    </main>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getAuthToken, clearAuthToken } from "@/plugins/auth";

export default {
  middleware: "auth",

  methods: {
    logout() {
      // Clear token from cookies and store
      clearAuthToken();
      this.$store.dispatch("auth/logout");

      // Redirect to login
      this.$router.push(this.localePath("/auth/login"));
    },
  },

  mounted() {
    if (process.client) {
      Cookies.set(`_source`, this.$route.query._source);
    }

    // Debug: Check if token exists
    const token = getAuthToken();
    console.log("🏠 Dashboard mounted - Token exists:", !!token);

    if (this.$store.getters["auth/getToken"]) {
      console.log(
        "🏠 Dashboard - Token from store:",
        this.$store.getters["auth/getToken"].substring(0, 20) + "..."
      );
    }

    // Debug: Check if user data exists
    if (this.$store.getters["auth/getUser"]) {
      const user = this.$store.getters["auth/getUser"];
      console.log("🏠 Dashboard - User data:", user.f_name, user.l_name);
    } else {
      console.log("🏠 Dashboard - No user data found");
    }
  },

  data() {
    return {
      showNav: false,
    };
  },
  created() {
    this.$store.dispatch("home/getData");
  },

  head() {
    const head = {
      titleTemplate: `%s - ${this.$t(`app.title`)}`,
      htmlAttrs: { lang: this.$i18n.locale, dir: this.$t(`app.dir`) },
      bodyAttrs: { class: `${this.$t(`app.dir`)} font-body` },
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.$t(`app.description`),
        },
      ],
    };

    return head;
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
    userDisplayName() {
      const user = this.$store.getters["auth/getUser"];
      console.log("🔄 Computing userDisplayName, user:", user);
      if (user && user.f_name && user.l_name) {
        const name = `${user.f_name} ${user.l_name}`;
        console.log("👤 Display name:", name);
        return name;
      }
      console.log("👤 No user data, returning default");
      return "User";
    },
  },
};
</script>
