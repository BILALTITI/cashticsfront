<template>
  <div>
    <div class="w-full">
      <div
        class="flex items-center content-center justify-between pb-5 border-b border-[#E7EDED] mb-6"
      >
        <CustomHeading
          image="/img/side-nav/save-task.svg"
          :title="$t(`sideNav.SavedTasks`)"
          class="mb-0"
        />
      </div>
      <div v-if="isLoading">
        <CustomLoader />
      </div>

      <div v-else>
        <div
          v-if="tasks.length > 0"
          class="grid lg:grid-cols-6 grid-cols-2 gap-[14px]"
        >
          <TaskCard
            v-for="(task, i) in tasks.slice(0, 6)"
            :key="i"
            :id="task.task.id"
            :image="task.task.image"
            :isFav="task.task.is_favorite"
            :title="task.task.service_name"
            :current="task.task.submission_answers"
            :total="task.task.total_number"
            :price="task.task.amount_per_person"
          />
        </div>

        <div v-else>
          <NoData />
        </div>

        <div class="flex justify-end mt-4">
          <PaginationComponent
            v-if="pagination.total > 0 && pagination.last_page > 1"
            :currentPage="pagination.current_page"
            :totalPages="pagination.last_page"
            @page-change="changePage"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TaskCard from "@/components/core/TaskCard.vue";
import NoData from "@/components/core/NoData.vue";
import PaginationComponent from "@/components/core/PaginationComponent.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    TaskCard,
    NoData,
    PaginationComponent,
  },

  data() {
    return {
      isLoading: true,
      tasks: [],
      pagination: {
        total: 0,
        current_page: 1,
        last_page: 1,
      },
    };
  },

  mounted() {
    this.getWishList();
  },

  methods: {
    async getWishList(page = 1) {
      try {
        this.isLoading = true;
        const response = await this.$axios.$get(`/wishList?page=${page}`);
        if (response.status && response.data) {
          this.tasks = response.data;
          this.pagination = response.meta;
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        this.isLoading = false;
      }
    },

    changePage(page) {
      this.getWishList(page);
    },
  },

  head() {
    return { title: this.$t(`sideNav.wishList`) };
  },
};
</script>
