<template>
  <div
    v-if="modelValue"
    class="modal w-full h-[100vh] fixed top-0 left-0 z-[999] flex justify-center items-center"
    :class="{ active: modelValue }"
  >
    <div
      class="overlay w-full h-full bg-dark bg-opacity-75 absolute top-0 left-0 z-50 cursor-pointer"
      @click="modelValue = !modelValue"
    ></div>

    <div
      :class="`${width} modal-content relative bg-white lg:p-10 py-5 px-3 border border-[#CAD9D3] lg:rounded-3xl rounded-lg z-50 overflow-y-auto`"
      style="max-height: 90vh;"
    >
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    modelValue: Boolean, // ✅ استقبال القيمة من الأب
    width: {
      typeof: String,
      default: "lg:w-[440px] w-full",
    },
  },

  computed: {
    isVisible: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },

  methods: {
    closeModal() {
      this.$emit("update:modelValue", false);
    },
  },
};
</script>

<style scoped>
.modal {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.modal.active {
  opacity: 1;
  visibility: visible;
}
</style>
