<template>
  <label class="flex items-center cursor-pointer gap-1">
    
    <div
      class="w-5 h-5 flex items-center justify-center border rounded-full transition-all"
      :class="{
        'border-gray': !isChecked,
        'border-primary bg-primary': isChecked,
      }"
      @click="toggleCheckbox"
    >
      <svg
        v-if="isChecked"
        class="w-3 h-3 text-white"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
      </svg>
    </div>

    <span
      class="text-base font-normal transition-all"
      :class="{ 'text-gray': !isChecked, 'text-primary': isChecked }"
      @click="toggleCheckbox"
    >
      {{ label }}

      <slot />
    </span>
  </label>
</template>

<script>
export default {
  props: {
    label: { type: String, required: true }, 
    value: { type: Boolean, default: false }, 
  },
  data() {
    return {
      isChecked: this.value,
    };
  },
  watch: {
    value(newVal) {
      this.isChecked = newVal;
    },
  },
  methods: {
    toggleCheckbox() {
      this.isChecked = !this.isChecked;
      this.$emit("input", this.isChecked); 
    },
  },
};
</script>
