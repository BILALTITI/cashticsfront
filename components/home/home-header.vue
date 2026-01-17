<template>
  <div>
    <nav id="navbar" class="landing-navbar w-full fixed top-0 left-0 z-[9999]">
      <!-- Top Nav -->
      <div class="flex items-center justify-between lg:py-5 py-4 bg-[#E4EDEA]">
        <div class="container">
          <div class="nav-contain flex items-center content-center justify-between">
            <!-- Logo -->
            <nuxt-link :to="localePath({ path: `/` })">
              <img
                src="/img/logo/logo.svg"
                class="w-[160px] h-[40px] object-contain"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </nuxt-link>

            <!-- Social Media + Language -->
            <ul class="social-media flex items-center content-center gap-4">
              <!-- Social Media Icons -->
              <li
                v-for="(social, index) in socialLinks"
                :key="index"
                class="lg:block hidden social-media-item"
              >
                <a
                  :href="social.link"
                  target="_blank"
                  class="w-[32px] h-[32px] bg-[#CAD9D3] flex items-center content-center justify-center rounded-full overflow-hidden"
                >
                  <img
                    :src="social.icon"
                    class="w-4 h-4 object-contain"
                    loading="lazy"
                    :alt="social.name"
                  />
                </a>
              </li>

              <!-- Language Switch -->
              <li>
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
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Nav -->
      <div class="bottom-nav w-full lg:py-6 bg-light">
        <div class="container">
          <div class="data flex items-center justify-between">
            <ul class="navbar-nav lg:flex hidden items-center gap-10">
              <li v-for="(item, index) in navbarLinks" :key="index" class="nav-item">
                <a
                  :href="`#${item.link}`"
                  @click.prevent="scrollToSection(item.link)"
                  class="cursor-pointer"
                >
                  <span
                    class="text-base font-normal text-[#868989] hover:text-primary transition-all duration-300"
                  >
                    {{ item.title }}
                  </span>
                </a>
              </li>
            </ul>

            <!-- Buttons -->
            <div class="button-sheet flex items-center gap-5">
              <!-- إذا كان المستخدم مسجل دخول -->
              <template v-if="isLoggedIn">
                <nuxt-link :to="localePath(`/dashboard`)" class="lg:w-[150px] w-full">
                  <customButton width="bubble-btn w-full" :title="$t(`buttons.GoToDashboard`)" />
                </nuxt-link>
              </template>

              <!-- إذا لم يكن المستخدم مسجل دخول -->
              <template v-else>
                <nuxt-link
                  :to="localePath(`/auth/login`)"
                  class="ltr:lg:w-[100px] rtl:lg:w-[120px] w-1/2"
                >
                  <customButton width="opacity-bk w-full" :title="$t(`pages.login`)" />
                </nuxt-link>
                <nuxt-link
                  :to="localePath(`/auth/registration`)"
                  class="ltr:lg:w-[100px] rtl:lg:w-[120px] w-1/2"
                >
                  <customButton width="bubble-btn w-full" :title="$t(`pages.Register`)" />
                </nuxt-link>
              </template>
            </div>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  data() {
    return {
      socialLinks: [],
      loadingSocial: true,
    };
  },

  created() {
    this.getSocialLinks();
  },

  computed: {
    isLoggedIn() {
      return this.$store.getters['auth/isAuthenticated'];
    },

    navbarLinks() {
      return [
        { title: this.$t(`navbar.AboutUs`), link: `about-us` },
        { title: this.$t(`navbar.EventFor`), link: `event-for` },
        { title: this.$t(`navbar.Overview`), link: `overview` },
        { title: this.$t(`navbar.Sponsors`), link: `sponsors` },
        // { title: this.$t(`navbar.Speakers`), link: `speakers` },
      ];
    },
  },

  methods: {
    async getSocialLinks() {
      const response = await this.$axios.$get('/site-socialMedia');
      if (response.status && response.data) {
        this.socialLinks = response.data;
      }
    },
    scrollToSection(sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const elementPosition = element.offsetTop - navbarHeight - 20; // 20px extra spacing

        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth',
        });
      } else {
        console.warn(`Section with id "${sectionId}" not found`);
      }
    },
  },

  mounted() {
    this.$nextTick(() => {
      window.addEventListener('scroll', function () {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;
        const nav_classes = navbar.classList;
        if (document.documentElement.scrollTop >= 150) {
          nav_classes.add('navscroll');
        } else {
          nav_classes.remove('navscroll');
        }
      });
    });
  },
};
</script>

<style lang="scss">
.landing-navbar {
  .button-sheet {
    @media (max-width: 992px) {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      padding: 20px 10px;
      background-color: #cad9d3;
      z-index: 9999;
      border-radius: 15px 15px 0px 0px;
    }
  }

  &.navscroll {
    box-shadow: 0px 6px 24px 0px rgba(32, 32, 32, 0.16);

    @media (min-width: 992px) {
      .bottom-nav {
        display: none;
      }
    }
  }

  .social-media-item a {
    &:hover img {
      animation: fadeInLeft 0.3s linear both;
    }
  }
}

.language-shape::after {
  content: '';
  position: absolute;
  width: 32px;
  height: 32px;
  background-color: var(--primary);
  top: 4px;
  border-radius: 50%;
  z-index: -1;
}
</style>
