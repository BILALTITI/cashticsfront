<template>
  <div class="w-full">
    <!-- Header Section -->
    <div
      class="border-b border-[#E7EDED] lg:mb-8 mb-6 flex justify-between items-center content-center gap-5 flex-wrap lg:pb-3 pb-2"
    >
      <CustomHeading
        image="/img/side-nav/terms.svg"
        :title="pageTitle"
        class="mb-0"
        style="margin-bottom: 0px"
      />
    </div>

    <!-- Navigation Buttons - Responsive -->
    <div
      ref="buttonContainer"
      class="flex items-center w-full overflow-x-auto scrollbar-hide snap-mandatory content-center gap-1 sm:gap-2 md:gap-3 lg:gap-5 pb-2"
    >
      <customButton
        :ref="`button-${index}`"
        class="px-1 sm:px-3 md:px-3 lg:px-4 text-xs sm:text-sm lg:text-base whitespace-nowrap flex-shrink-0 min-w-0"
        v-for="(page, index) in pages"
        :key="page.id"
        @click="selectPage(page, index)"
        :width="[
          'min-w-fit',
          selectedIndex === index ? 'bubble-btn' : ' opacity-bk',
        ]"
        :title="page.title"
      />
    </div>

    <div v-if="isLoading">
      <CustomLoader />
    </div>

    <div v-else>
      <div v-if="selectedPage" class="w-full lg:mt-10 mt-5">
        <!-- Date -->
        <p class="text-gray text-sm sm:text-base font-normal mb-2 lg:mb-3">
          {{ selectedPage.created_at }}
        </p>

        <!-- Title -->
        <h2
          class="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 lg:mb-6 text-semiDark"
        >
          {{ selectedPage.title }}
        </h2>

        <!-- Content -->
        <div
          class="text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg prose prose-sm sm:prose-base lg:prose-lg max-w-none"
          v-html="selectedPage.content"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: `dashboard`,
  scrollToTop: true,

  data() {
    return {
      pages: [], // جميع الصفحات
      selectedPage: null, // الصفحة المختارة
      selectedIndex: 0, // أول زر Active
      pageTitle: "", // عنوان الهيدر
      isLoading: false,
    };
  },

  async mounted() {
    try {
      const response = await this.$axios.$get("/static-pages");
      if (response.status && response.data.length) {
        this.pages = response.data;
        // اجعل أول زر Active افتراضيًا
        this.selectPage(this.pages[0], 0);
      }
    } catch (error) {
      console.error("Error fetching static pages:", error);
    }
  },

  methods: {
    async selectPage(page, index) {
      this.selectedIndex = index;
      this.pageTitle = page.title;

      this.$nextTick(() => {
        this.scrollToSelectedButton(index);
      });

      try {
        this.isLoading = true;

        const res = await this.$axios.$get(`/static-pages/${page.slug}`);

        if (res.status && res.data) {
          this.selectedPage = res.data; // ✅ مباشرة
        }
      } catch (err) {
        console.error("Error fetching page details:", err);
      } finally {
        this.isLoading = false;
      }
    },

    scrollToSelectedButton(index) {
      console.log("Attempting to scroll to button index:", index);

      const scrollToButton = () => {
        const container = this.$refs.buttonContainer;
        if (!container) {
          console.log("Container not found");
          return false;
        }

        let buttonElement = null;

        // Method 1: Try using refs
        const buttonRef = `button-${index}`;
        const button = this.$refs[buttonRef];
        if (button) {
          buttonElement = Array.isArray(button) ? button[0] : button;
          console.log("Using ref method");
        }

        // Method 2: Try querySelector
        if (!buttonElement) {
          const buttons = container.querySelectorAll(
            'button, [class*="customButton"]'
          );
          if (buttons[index]) {
            buttonElement = buttons[index];
            console.log("Using querySelector method");
          }
        }

        // Method 3: Try all children
        if (!buttonElement) {
          const allButtons = container.children;
          if (allButtons[index]) {
            buttonElement = allButtons[index];
            console.log("Using children method");
          }
        }

        if (buttonElement) {
          // Get the actual DOM element if it's a Vue component
          let domElement = buttonElement;

          // If it's a Vue component, try to get the $el or find the actual button
          if (buttonElement.$el) {
            domElement = buttonElement.$el;
          } else if (buttonElement.querySelector) {
            // If it has querySelector, it might be a component wrapper
            const actualButton =
              buttonElement.querySelector("button") || buttonElement;
            domElement = actualButton;
          }

          // Ensure we have a valid DOM element
          if (
            !domElement ||
            typeof domElement.getBoundingClientRect !== "function"
          ) {
            console.log("Invalid DOM element, trying alternative approach");
            // Try to find the actual button element
            const actualButton = container.querySelector(
              `button:nth-child(${index + 1})`
            );
            if (actualButton) {
              domElement = actualButton;
            } else {
              console.log("Could not find valid DOM element");
              return false;
            }
          }

          // Check if scrollIntoView is available
          if (typeof domElement.scrollIntoView === "function") {
            domElement.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
              inline: "center",
            });
          } else {
            // Manual scroll calculation
            const containerRect = container.getBoundingClientRect();
            const buttonRect = domElement.getBoundingClientRect();

            // Calculate scroll position to center the button
            const scrollLeft =
              domElement.offsetLeft -
              containerRect.width / 2 +
              buttonRect.width / 2;

            // Ensure scroll position is within bounds
            const maxScrollLeft = container.scrollWidth - container.clientWidth;
            const finalScrollLeft = Math.max(
              0,
              Math.min(scrollLeft, maxScrollLeft)
            );

            // Smooth scroll to the button
            container.scrollTo({
              left: finalScrollLeft,
              behavior: "smooth",
            });
          }
          return true;
        }

        return false;
      };

      // Try immediately
      if (!scrollToButton()) {
        // If failed, try after a short delay
        setTimeout(() => {
          scrollToButton();
        }, 100);
      }
    },
  },

  head() {
    return { title: this.$t(`sideNav.termsOfService`) };
  },
};
</script>

<style lang="scss" scoped>
// Custom scrollbar for navigation buttons
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

// Snap scrolling for better mobile experience
.snap-mandatory {
  scroll-snap-type: x mandatory;
}

// Button snap points
.customButton {
  scroll-snap-align: start;
  scroll-snap-stop: normal;
}

// Responsive content styling
.prose {
  // Ensure proper spacing on mobile
  @media (max-width: 640px) {
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      font-size: 1.125rem;
      line-height: 1.5;
      margin-top: 1rem;
      margin-bottom: 0.5rem;
    }

    p {
      margin-bottom: 0.75rem;
    }

    ul,
    ol {
      padding-left: 1rem;
      margin-bottom: 0.75rem;
    }

    li {
      margin-bottom: 0.25rem;
    }
  }

  // Better spacing on larger screens
  @media (min-width: 1024px) {
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      margin-top: 1.5rem;
      margin-bottom: 1rem;
    }

    p {
      margin-bottom: 1rem;
    }
  }
}

// Navigation button hover effects
.customButton {
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}

// Mobile-specific improvements
@media (max-width: 640px) {
  .customButton {
    min-width: auto;
    padding: 0.25rem 0.5rem;
    font-size: 0.625rem;
    max-width: 100px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    transition: all 0.2s ease;
  }

  // Ensure proper scrolling
  .flex {
    min-width: 0;
    gap: 0.25rem;
    padding: 0 0.5rem; // Add padding for better touch experience
  }

  // Enhanced scroll behavior
  .scrollbar-hide {
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch; // iOS smooth scrolling
  }

  // Active button highlight
  .customButton:active {
    transform: scale(0.95);
  }
}

// Tablet improvements
@media (min-width: 641px) and (max-width: 1023px) {
  .customButton {
    padding: 0.625rem 1rem;
    font-size: 0.875rem;
  }
}

// Desktop improvements
@media (min-width: 1024px) {
  .customButton {
    padding: 0.75rem 1.25rem;
    font-size: 1rem;
  }
}
</style>
