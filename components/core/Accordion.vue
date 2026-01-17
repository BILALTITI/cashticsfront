<template>
  <div class="accordion">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="accordion-item border border-[#E7EDED] mb-5 px-3 py-4"
        :class="activeIndex === index ? 'rounded-[15px]' : 'rounded-full'"
    >
      <!-- العنوان -->
      <button
        class="accordion-header w-full flex justify-between items-center text-lg font-normal text-primary"
        @click="toggleAccordion(index)"
      >
        {{ item.question }}
        <span>
          <svg
            v-if="activeIndex === index"
            class="w-5 h-5 transform rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 15l7-7 7 7"
            />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>

      <!-- الإجابة -->
      <transition name="fade">
        <div
          v-show="activeIndex === index"
          class="accordion-body mt-2 text-gray-600"
        >
          {{ item.answer }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: "Accordion",
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      activeIndex: null
    };
  },
  methods: {
    toggleAccordion(index) {
      this.activeIndex = this.activeIndex === index ? null : index;
    }
  }
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
