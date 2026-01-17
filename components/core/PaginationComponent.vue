<template>
  <div class="flex justify-center items-center mt-4 gap-3">
    <button
      @click="$emit('page-change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="w-[50px] h-[50px] flex items-center content-center bg-[#E7EDED] rounded-full justify-center text-primary text-base rtl:scale-x-[-1]"
    >
      ←
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      @click="$emit('page-change', page)"
      class="w-[50px] h-[50px] flex items-center content-center justify-center text-base border rounded-full"
      :class="page === currentPage ? 'bg-primary text-white border-primary' : 'border-[#D7DCDC] text-[#B5B9B9]'"
    >
      {{ page }}
    </button>

    <button
      @click="$emit('page-change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="w-[50px] h-[50px] flex items-center content-center bg-[#E7EDED] rounded-full justify-center text-primary text-base rtl:scale-x-[-1]"
    >
      →
    </button>
  </div>
</template>

<script>
export default {
  props: {
    currentPage: Number,
    totalPages: Number,
  },
};
</script>
