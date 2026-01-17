<template>
  <div :class="`form-group w-full relative ${disableShape}`">
    <label
      v-if="labelName"
      :for="labelName"
      class="text-base font-light mb-2 block"
      :class="{ 'text-red-500': errorMessage }"
    >
      {{ labelName }}
    </label>

    <div class="form-icon w-full h-[48px] relative z-10">
      <input
        :id="labelName"
        :type="isPasswordVisible ? 'text' : type"
        class="w-full h-full rounded-full ltr:pr-12 ltr:pl-3 rtl:pr-3 rtl:pl-12 text-dark font-normal placeholder:text-gray placeholder:text-base placeholder:font-normal bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6]"
        :class="{ 'border-red-500': errorMessage }"
        :placeholder="placeholder"
        :disabled="isDisabled"
        :value="value"
        :min="type === 'number' ? 0 : undefined"
        @input="$emit('input', $event.target.value)"
      />

      <!--  Icon -->
      <img
        v-if="icon"
        :src="`/img/forms/${icon}.svg`"
        class="w-5 h-5 object-contain block absolute top-[14px] ltr:right-3 rtl:left-3 z-10 pointer-events-none"
        loading="lazy"
        :alt="$t(`app.title`)"
      />

      <!--  Toggle Password Visibility -->
      <button
        v-if="type === 'password'"
        type="button"
        class="absolute top-1/2 transform -translate-y-1/2 rtl:left-3 ltr:right-3 z-10"
        @click.stop.prevent="togglePasswordVisibility"
      >
        <img
          :src="isPasswordVisible ? '/img/forms/eye.svg' : '/img/forms/eye-off.svg'"
          class="w-5 h-5 object-contain block"
          loading="lazy"
          :alt="$t('app.title')"
        />
      </button>
    </div>

    <p v-if="errorMessage" class="text-red-500 text-sm mt-1">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    labelName: { type: String, required: false },
    placeholder: { type: String, required: true },
    icon: { type: String, required: false },
    type: { type: String, required: true },
    errorMessage: { type: String, required: false },
    disableShape: { type: String, required: false },
    isDisabled: { type: Boolean, default: false, required: false},
    value: { type: [String, Number], required: false }, // ✅ التغيير هنا
  },

  data() {
    return {
      isPasswordVisible: false
    };
  },

  methods: {
    togglePasswordVisibility() {
      this.isPasswordVisible = !this.isPasswordVisible;
    }
  }
};
</script>

<style>
  .disableShape input {
    background-color: #f7f7f7;
    cursor: not-allowed;
  }
</style>
