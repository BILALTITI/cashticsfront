<template>
  <div class="relative w-full" v-click-outside="handleClickOutside">
    <!-- Label -->
    <label
      :for="id"
      class="font-normal text-base block mb-2"
      :class="{ 'text-red-500': errorMessage, 'text-dark': !errorMessage }"
    >
      {{ label }}
    </label>

    <!-- Select Input -->
    <div
      class="flex w-full h-[50px] ltr:pe-[54px] rtl:ps-[54px] text-dark text-base border rounded-full font-medium ltr:ps-[10px] rtl:pe-[10px] content-center gap-2 items-center px-3 py-2"
      :class="{
        'border-red-500': errorMessage, // لون الإطار أحمر عند الخطأ
        'border-[#D7DCDC]': !errorMessage, // الإطار الافتراضي
        'bg-[#eee]': disabled,
      }"
    >
      <input
        type="text"
        :placeholder="selectedItem ? '' : placeholder"
        class="flex-1 text-sm text-dark form-control bg-transparent border-none outline-none cursor-pointer font-light"
        readonly
        :value="selectedItem ? selectedItem.name : ''"
        @click="toggleDropdown"
        :disabled="disabled"
      />
      <button
        :class="{ 'pointer-events-none': disabled }"
        type="button"
        @click.prevent="toggleDropdown"
        class="down-arrow absolute top-[calc(50% - 12px)] ltr:right-5 rtl:left-5"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.0008 14.9998L7.75781 10.7578L9.17281 9.34375L12.0008 12.1718L14.8288 9.34375L16.2438 10.7578L12.0008 14.9998Z"
            fill="#004225"
          />
        </svg>
      </button>
    </div>

    <!-- Error Message -->
    <p v-if="errorMessage" class="text-red-500 text-sm mt-2">
      {{ errorMessage }}
    </p>

    <!-- Dropdown -->
    <div
      class="absolute top-full max-h-[300px] overflow-y-auto left-0 w-full my-2 bg-white border border-[#E5E7E7] rounded-lg shadow-lg z-50"
      v-if="showDropdown"
    >
      <!-- Search Input -->
      <div class="p-2 sticky top-0 backdrop:blur-lg backdrop-blur-lg">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search..."
          class="w-full px-3 py-2 border border-[#E5E7E7] rounded-md"
        />
      </div>

      <!-- Options -->
      <div
        v-for="option in filteredOptions"
        :key="option.id"
        @click="
          selectItem(option);
          showDropdown = false;
        "
        class="flex items-center py-2 px-4 text-sm cursor-pointer hover:bg-gray-100"
      >
        <div class="flex-1">
          <div class="text-dark text-base font-medium">
            {{ option.name }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import vClickOutside from 'v-click-outside';

export default {
  name: 'SingleSelect',
  directives: {
    clickOutside: vClickOutside.directive,
  },
  props: {
    label: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      required: true,
    },
    options: {
      type: Array,
      required: true,
    },
    value: {
      type: [String, Number, Object],
      default: null,
    },
    id: {
      type: String,
      required: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    errorMessage: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      selectedItem: this.value,
      showDropdown: false,
      searchQuery: '',
    };
  },
  computed: {
    filteredOptions() {
      return this.options.filter(option =>
        option.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
  },
  watch: {
    value(newValue) {
      this.selectedItem = newValue;
    },
  },
  methods: {
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
      this.searchQuery = ''; // Reset search query when dropdown is toggled
    },
    selectItem(item) {
      this.selectedItem = item;
      this.$emit('input', item);
    },
    handleClickOutside() {
      this.showDropdown = false;
    },
  },
};
</script>

<style>
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
}
</style>
