<template>
  <div>
    <div class="w-full">
      <div
        class="flex items-center content-center justify-between mb-6 flex-wrap gap-3"
      >
        <CustomHeading
          image="/img/side-nav/all-notifications.svg"
          :title="$t(`sideNav.Notifications`)"
          class="mb-0"
        />
        
        <div class="flex items-center gap-4">
          <!-- Mark All as Read Button -->
          <button
            v-if="unreadCount > 0"
            @click="markAllAsRead"
            class="text-primary text-sm font-medium hover:underline"
          >
            {{ $i18n.locale === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read' }}
          </button>
          
          <!-- Connection Status -->
          <div class="flex items-center gap-2">
            <span 
              class="w-3 h-3 rounded-full"
              :class="isConnected ? 'bg-green-500' : 'bg-red-500'"
            ></span>
            <span class="text-sm text-gray">
              {{ isConnected ? 'متصل' : 'غير متصل' }}
            </span>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-10">
        <CustomLoader />
      </div>

      <!-- Notifications List -->
      <div v-else-if="notifications.length > 0" class="grid grid-cols-1 gap-[10px]">
        <div
          v-for="(notification, i) in notifications"
          :key="notification.id || i"
          class="notification-box w-full pb-[10px] border-b border-[#E7EDED] flex items-start content-start justify-between gap-3 last:border-b-0 last:pb-0 cursor-pointer"
          :class="{ 
            'new-notification': notification.isNew,
            'read-notification': notification.read_at 
          }"
          @click="handleNotificationClick(notification)"
        >
          <div
            class="icon lg:w-[60px] w-[40px] lg:h-[60px] h-[40px] rounded-full flex items-center content-center justify-center flex-shrink-0"
            :class="notification.read_at ? 'bg-gray-100' : 'bg-[#E4EDEA]'"
          >
            <img
              src="/img/side-nav/all-notifications.svg"
              class="w-1/2 h-1/2 object-contain block"
              :alt="$t(`app.title`)"
              :style="notification.read_at ? 'filter: grayscale(100%) opacity(0.5)' : 'filter: var(--primary-filter)'"
              loading="lazy"
            />
          </div>

          <div class="contain flex-1">
            <div
              class="flex-data flex justify-between items-center content-center mb-2 flex-wrap gap-1"
            >
              <p 
                class="lg:text-xl text-base font-bold name"
                :class="notification.read_at ? 'text-gray' : 'text-semiDark'"
              >
                {{ notification.title || $t(`sideNav.Notifications`) }}
              </p>

              <p class="text-gray text-sm font-normal">
                {{ notification.created_at }}
              </p>
            </div>

            <p 
              class="lg:text-base text-sm font-normal"
              :class="notification.read_at ? 'text-gray' : 'text-semiDark'"
            >
              {{ notification.message }}
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="flex items-center gap-1 flex-shrink-0">
            <!-- Mark as Read Button -->
            <button
              v-if="!notification.read_at"
              @click.stop="markAsRead(notification)"
              class="w-[36px] h-[36px] flex items-center justify-center hover:bg-green-50 rounded-full transition-colors"
              :title="$i18n.locale === 'ar' ? 'تحديد كمقروء' : 'Mark as read'"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </button>

            <!-- Delete Button -->
            <button
              @click.stop="deleteNotification(notification)"
              class="w-[36px] h-[36px] flex items-center justify-center hover:bg-red-50 rounded-full transition-colors"
              :title="$i18n.locale === 'ar' ? 'حذف' : 'Delete'"
            >
              <img
                src="/img/icons/delete.svg"
                class="w-5 h-5 object-contain"
                loading="lazy"
                :alt="$i18n.locale === 'ar' ? 'حذف' : 'Delete'"
              />
            </button>
          </div>
        </div>
      </div>

      <!-- No Data State -->
      <NoData v-else />
    </div>
  </div>
</template>

<script>
import NoData from "@/components/core/NoData.vue";
import CustomLoader from "@/components/core/CustomLoader.vue";

export default {
  layout: `dashboard`,
  scrollToTop: true,

  components: {
    NoData,
    CustomLoader,
  },

  computed: {
    notifications() {
      return this.$store.getters["notifications/getNotifications"] || [];
    },
    loading() {
      return this.$store.getters["notifications/isLoading"];
    },
    isConnected() {
      return this.$store.getters["notifications/isConnected"];
    },
    unreadCount() {
      return this.$store.getters["notifications/getUnreadCount"] || 0;
    },
  },

  methods: {
    // Mark single notification as read (on click)
    async handleNotificationClick(notification) {
      if (!notification.read_at) {
        await this.$store.dispatch("notifications/markAsRead", notification.id);
      }
    },

    // Mark single notification as read (button)
    async markAsRead(notification) {
      await this.$store.dispatch("notifications/markAsRead", notification.id);
      this.$toast.success(
        this.$i18n.locale === 'ar' 
          ? 'تم تحديد الإشعار كمقروء' 
          : 'Notification marked as read'
      );
    },

    // Mark all notifications as read
    async markAllAsRead() {
      await this.$store.dispatch("notifications/markAllAsRead");
      this.$toast.success(
        this.$i18n.locale === 'ar' 
          ? 'تم تحديد جميع الإشعارات كمقروءة' 
          : 'All notifications marked as read'
      );
    },

    // Delete notification
    async deleteNotification(notification) {
      const confirmMessage = this.$i18n.locale === 'ar' 
        ? 'هل أنت متأكد من حذف هذا الإشعار؟' 
        : 'Are you sure you want to delete this notification?';
      
      if (confirm(confirmMessage)) {
        try {
          await this.$store.dispatch("notifications/deleteNotification", notification.id);
          this.$toast.success(
            this.$i18n.locale === 'ar' 
              ? 'تم حذف الإشعار بنجاح' 
              : 'Notification deleted successfully'
          );
      } catch (error) {
          this.$toast.error(
            this.$i18n.locale === 'ar' 
              ? 'فشل في حذف الإشعار' 
              : 'Failed to delete notification'
          );
        }
      }
    },
  },

  head() {
    return { title: this.$t(`sideNav.Notifications`) };
  },
};
</script>

<style lang="scss">
.notification-box {
  transition: all 0.3s linear;

  &:hover .name {
    color: var(--primary);
  }

  &.new-notification {
    animation: slideIn 0.5s ease-out;
    background-color: rgba(0, 66, 37, 0.05);
    border-radius: 8px;
    padding: 10px;
    margin: -10px;
    margin-bottom: 0;
  }

  &.read-notification {
    opacity: 0.7;
    
    .icon {
      background-color: #f3f4f6;
    }
  }
}

@keyframes slideIn {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
