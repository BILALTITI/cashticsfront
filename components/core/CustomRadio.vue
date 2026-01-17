<template>
  <label class="flex items-center cursor-pointer gap-1">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      @change="$emit('update:modelValue', value)"
      class="hidden"
    />

    <div
      class="w-5 h-5 flex items-center justify-center border rounded-full transition-all"
      :class="{
        'border-gray': modelValue !== value,
        'border-primary bg-primary': modelValue === value,
      }"
    >
      <svg
        v-if="modelValue === value"
        class="w-3 h-3 text-white"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>

    <span
      class="text-base font-normal transition-all"
      :class="{ 'text-gray': modelValue !== value, 'text-primary': modelValue === value }"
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
    value: { type: [String, Number], required: true },
    modelValue: { type: [String, Number], required: true },
    name: { type: String, required: true },
  },
};
</script>
