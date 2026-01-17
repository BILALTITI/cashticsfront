<template>
  <div class="form-group w-full relative">
    <label
      v-if="labelName"
      :for="labelName"
      class="text-base font-light mb-2 block"
      :class="{ 'text-red-500': errorMessage }"
    >
      {{ labelName }}
    </label>

    <div class="form-icon w-full h-[120px] relative z-10">
      <textarea
        :id="labelName"
        class="w-full h-full rounded-[16px] resize-none ltr:pr-12 ltr:pl-3 rtl:pr-3 rtl:pl-12 text-dark font-normal placeholder:text-gray placeholder:text-base placeholder:font-normal bg-[#FDFFFF] border border-[#D7DCDC] focus:outline-none focus:ring-1 focus:ring-[#F3F8F6] pt-[15px]"
        :class="{ 'border-red-500': errorMessage }"
        :placeholder="placeholder"
        v-model="textareaValue"
      ></textarea>

      <img
        v-if="icon"
        :src="`/img/forms/${icon}.svg`"
        class="w-5 h-5 object-contain block absolute top-[14px] ltr:right-3 rtl:left-3 z-10 pointer-events-none"
        loading="lazy"
        :alt="$t(`app.title`)"
      />
    </div>

    <p v-if="errorMessage" class="text-red-500 text-sm mt-1">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    labelName: String,
    placeholder: String,
    icon: String,
    errorMessage: String,
    modelValue: { type: String, default: "" },
  },
  emits: ["update:modelValue"],
  
  data() {
    return {
      textareaValue: this.modelValue
    };
  },
  
  watch: {
    modelValue(newVal) {
      this.textareaValue = newVal;
    },
    textareaValue(newVal) {
      this.$emit('update:modelValue', newVal);
    }
  }
};
</script>
