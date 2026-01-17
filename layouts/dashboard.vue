<template>
  <div>
    <div
      class="top-nav w-full lg:py-5 py-3 lg:px-8 px-4 bg-[#FDFFFF] fixed top-0 left-0 flex justify-between items-center content-center lg:border-b-0 border-b border-[#E7EDED] z-50"
    >
      <nuxt-link
        :to="localePath({ path: `/` })"
        class="lg:w-[198px] w-[150px] h-[40px] flex"
      >
        <img
          src="/img/logo/logo.svg"
          class="w-full h-full object-contain block"
          loading="lazy"
          :alt="$t(`app.title`)"
        />
      </nuxt-link>

      <div class="flex items-center content-center lg:gap-3 gap-1">
        <nuxt-link
          :to="localePath({ path: `/dashboard/notifications` })"
          class="w-10 h-10 flex relative"
        >
          <img
            src="/img/side-nav/notification.svg"
            class="w-full h-full object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
          <!-- Notification Badge -->
          <span
            v-if="unreadNotificationsCount > 0"
            class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
          >
            {{ unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount }}
          </span>
        </nuxt-link>

        <div class="contain lg:px-3 px-1 border-x border-[#E7EDED]">
          <nuxt-link
            :to="localePath({ path: `/dashboard/wallet` })"
            class="lg:w-[130px] w-10 h-10 flex items-center content-center gap-2 p-1 rounded-full border border-[#E7EDED]"
          >
            <img
              src="/img/side-nav/wallet.svg"
              class="w-8 h-8 object-contain block"
              loading="lazy"
              :alt="$t(`app.title`)"
            />

            <span
              class="text-primary text-base font-bold ltr:pl-2 rtl:pr-2 ltr:border-l rtl:border-r border-[#E7EDED] lg:block hidden"
            >
              {{ $t(`sideNav.Wallet`) }}
            </span>
          </nuxt-link>
        </div>

        <nuxt-link
          :to="
            localePath({
              path: `/dashboard/profile`,
              query: {
                type: $store.getters['auth/getUser']
                  ? $store.getters['auth/getUser'].type
                  : '',
                uuid: $store.getters['auth/getUser']
                  ? $store.getters['auth/getUser'].uuid
                  : '',
              },
            })
          "
          class="lg:w-fit w-10 h-10 flex items-center content-center gap-2 p-2 rounded-full border border-[#E7EDED]"
        >
          <span class="text-primary text-lg font-medium lg:block hidden">
            {{ userDisplayName }}
          </span>
          <img
            src="/img/side-nav/user.svg"
            class="w-6 h-6 object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </nuxt-link>
      </div>
    </div>

    <div
      class="side-nav w-[238px] h-[100vh] ltr:border-r rtl:border-l border-[#E7EDED] bg-[#FDFFFF] px-5 fixed top-[80px] ltr:left-0 rtl:right-0 z-10 lg:flex flex-col hidden overflow-y-scroll lg:pb-[200px] pb-[50px]"
    >
      <div
        v-for="(menu, i) in menuSections"
        :key="i"
        class="side-bar w-full mb-8"
      >
        <p class="text-sm text-gray font-normal mb-4">
          {{ menu.title }}
        </p>

        <div class="flex flex-col gap-4">
          <nuxt-link
            v-for="(item, i) in menu.items"
            :key="i"
            :to="localePath({ path: `${item.link}` })"
            class="flex items-center content-center gap-2 w-full h-[48px] rounded-full link p-1"
          >
            <div
              class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-[#E4EDEA]"
            >
              <img
                :src="`/img/side-nav/${item.img}.svg`"
                class="w-1/2 h-1/2 object-contain block"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </div>

            <span class="text-base font-medium text-semiDark">
              {{ item.name }}
            </span>
          </nuxt-link>
        </div>
      </div>

      <!-- Logout Button -->
      <div class="w-full pt-4 border-t border-[#E7EDED]">
        <button
          @click="logout"
          class="flex items-center content-center gap-2 w-full h-[48px] rounded-full logout-btn p-1 hover:bg-red-50 transition-all duration-300"
        >
          <div
            class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-red-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E22900"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </div>

          <span class="text-base font-medium text-red-600">
            {{ $t(`sideNav.Logout`) }}
          </span>
        </button>
      </div>
    </div>

    <div
      v-for="(menu, i) in filteredMenuSections.slice(0, 1)"
      :key="i"
      class="bottom-sheet w-full fixed bottom-0 left-0 z-50 bg-light border-t border-[#E7EDED] lg:hidden grid grid-cols-5 gap-0 py-2 px-1"
    >
      <nuxt-link
        v-for="(item, i) in menu.items.slice(0, 4)"
        :key="i"
        :to="localePath({ path: `${item.link}` })"
        class="flex flex-col gap-1 link p-1 justify-center items-center content-center"
      >
        <div
          class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-[#E4EDEA]"
        >
          <img
            :src="`/img/side-nav/${item.img}.svg`"
            class="w-1/2 h-1/2 object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>

        <span class="text-[9px] font-medium text-semiDark">
          {{ item.name }}
        </span>
      </nuxt-link>

      <button
        :class="showNav ? 'active-toggle' : ''"
        @click="showNav = !showNav"
        class="flex flex-col gap-1 link p-1 items-center content-center justify-center"
      >
        <div
          class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-[#E4EDEA]"
        >
          <img
            :src="`/img/side-nav/menu.svg`"
            class="w-1/2 h-1/2 object-contain block"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>

        <span class="text-[9px] font-medium text-semiDark"> menu </span>
      </button>
    </div>

    <div
      :class="showNav ? ' opacity-100 visible' : ' opacity-0 invisible'"
      class="bottom-nav w-full h-full fixed top-0 left-0 z-[49]"
    >
      <div
        @click="showNav = !showNav"
        class="overlay w-full h-full absolute top-0 left-0 z-0 bg-dark bg-opacity-70"
      ></div>

      <div
        :class="showNav ? 'active-nav' : ''"
        class="popup-shape w-full h-[60vh] bottom-[70px] left-0 bg-light fixed z-40 px-2 pt-2 pb-[20px] border border-b-0 border-primary border-opacity-10 rounded-t-[20px]"
      >
        <div
          @click="showNav = !showNav"
          class="bar w-1/2 h-[4px] bg-primary bg-opacity-20 rounded-full mb-6 mx-auto"
        ></div>

        <div class="grid grid-cols-2 gap-2">
          <div
            v-for="(menu, i) in menuSections"
            :key="i"
            class="side-bar w-full"
          >
            <p class="text-sm text-gray font-normal mb-2">
              {{ menu.title }}
            </p>

            <div class="flex flex-col gap-3">
              <nuxt-link
                @click.native="showNav = false"
                v-for="(item, i) in menu.items"
                :key="i"
                :to="localePath({ path: `${item.link}` })"
                class="flex items-center content-center gap-2 w-full h-[48px] rounded-full link p-1"
              >
                <div
                  class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-[#E4EDEA]"
                >
                  <img
                    :src="`/img/side-nav/${item.img}.svg`"
                    class="w-1/2 h-1/2 object-contain block"
                    loading="lazy"
                    :alt="$t(`app.title`)"
                  />
                </div>

                <span class="text-sm font-medium text-semiDark">
                  {{ item.name }}
                </span>
              </nuxt-link>
            </div>

            <!-- Mobile Logout Button -->
            <div class="w-full mt-4 pt-4 border-t border-[#E7EDED]">
              <button
                @click="logout"
                class="flex items-center content-center gap-2 w-full h-[48px] rounded-full logout-btn p-1 hover:bg-red-50 transition-all duration-300"
              >
                <div
                  class="icon w-[40px] h-[40px] flex items-center content-center justify-center rounded-full bg-red-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E22900"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                </div>

                <span class="text-base font-medium text-red-600">
                  {{ $t(`sideNav.Logout`) }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <main
      class="w-full lg:pt-[100px] pt-[80px] lg:ltr:pl-[258px] lg:ltr:pr-8 lg:rtl:pl-8 lg:rtl:pr-[258px] px-3 lg:pb-[40px] pb-[100px]"
    >
      <nuxt />
    </main>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getAuthToken, clearAuthToken } from "@/plugins/auth";

export default {
  middleware: "auth",

  data() {
    return {
      showNav: false,
      echoChannel: null,
      notificationAudio: null,
      audioEnabled: false,
      wsConnected: false,
      pollingInterval: null,
    };
  },

  created() {
    this.$store.dispatch("home/getData");
    // Refresh user data to get latest type/permissions
    this.$store.dispatch("auth/refreshUser");
  },

  mounted() {
    if (process.client) {
      Cookies.set(`_source`, this.$route.query._source);

      // Create audio element for notification sound
      this.notificationAudio = new Audio("/sounds/notification.mp3");
      // this.notificationAudio.volume = 0.5;
      
      // Pre-load audio
      this.notificationAudio.load();

      // Enable audio on first user interaction
      this.enableAudioOnInteraction();

      // Fetch initial notifications
      this.$store.dispatch("notifications/fetchNotifications");

      // Initialize real-time notifications with retry
      this.initWithRetry();
    }
  },

  beforeDestroy() {
    // Clean up WebSocket connection
    this.disconnectRealtime();
    // Clean up polling
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
    // Remove event listeners
    if (process.client) {
      document.removeEventListener('click', this.unlockAudio);
      document.removeEventListener('touchstart', this.unlockAudio);
    }
  },

  watch: {
    // Watch for user changes to reinitialize WebSocket
    user: {
      handler(newUser) {
        if (newUser?.id && !this.echoChannel) {
          console.log("👤 User loaded, initializing WebSocket...");
          this.initRealtimeNotifications();
        }
      },
      immediate: false,
    },
  },

  methods: {
    // ✅ Enable audio after user interaction (browser policy)
    enableAudioOnInteraction() {
      const unlockAudio = () => {
        if (this.notificationAudio && !this.audioEnabled) {
          // Try to play and immediately pause to unlock audio
          this.notificationAudio.play()
            .then(() => {
              this.notificationAudio.pause();
              this.notificationAudio.currentTime = 0;
              this.audioEnabled = true;
              console.log('🔊 Audio unlocked successfully');
            })
            .catch(() => {
              // Silent fail - will try again on next interaction
            });
        }
        // Remove listeners after successful unlock
        if (this.audioEnabled) {
          document.removeEventListener('click', unlockAudio);
          document.removeEventListener('touchstart', unlockAudio);
        }
      };
      
      document.addEventListener('click', unlockAudio, { once: false });
      document.addEventListener('touchstart', unlockAudio, { once: false });
      
      // Store reference for cleanup
      this.unlockAudio = unlockAudio;
    },

    // ✅ Initialize with retry mechanism
    initWithRetry(retries = 5) {
      const user = this.$store.getters["auth/getUser"];
      const echo = this.$echo?.get();

      if (user?.id && echo) {
        this.initRealtimeNotifications();
      } else if (retries > 0) {
        console.log(`⏳ Waiting for user/echo... retries left: ${retries}`);
        setTimeout(() => {
          this.initWithRetry(retries - 1);
        }, 1500);
      } else {
        console.warn(
          "❌ Could not initialize real-time notifications after retries"
        );
      }
    },

    // ✅ Initialize real-time notifications globally
    initRealtimeNotifications() {
      const user = this.$store.getters["auth/getUser"];
      if (!user?.id) {
        console.warn("No user ID available for real-time notifications");
        return;
      }

      // Don't initialize if already connected
      if (this.echoChannel) {
        console.log("Already subscribed to notifications channel");
        return;
      }

      try {
        const echo = this.$echo?.get();

        if (!echo) {
          console.warn("Echo not initialized, starting polling fallback...");
          this.startNotificationPolling();
          return;
        }

        const userId = user.id;
        const channelName = `user.notifications.${userId}`;

        // Subscribe to the private notifications channel
        this.echoChannel = echo
          .private(channelName)
          .listen(".notification.created", (data) => {
            console.log("🔔 New notification received:", data);
            this.handleNewNotification(data);
          })
          .listen(".NotificationCreated", (data) => {
            console.log("🔔 New notification received:", data);
            this.handleNewNotification(data);
          })
          .listen("NotificationCreated", (data) => {
            console.log("🔔 New notification received:", data);
            this.handleNewNotification(data);
          });

        // Listen for connection status
        if (echo.connector?.pusher?.connection) {
          const connection = echo.connector.pusher.connection;
          
          connection.bind("connected", () => {
            this.wsConnected = true;
            this.$store.dispatch("notifications/setConnected", true);
            console.log("✅ WebSocket connected globally");
            // Stop polling if WS connected
            if (this.pollingInterval) {
              clearInterval(this.pollingInterval);
              this.pollingInterval = null;
              console.log("🛑 Notification polling stopped (WS connected)");
            }
          });

          connection.bind("disconnected", () => {
            this.wsConnected = false;
            this.$store.dispatch("notifications/setConnected", false);
            console.log("❌ WebSocket disconnected");
            // Start polling as fallback
            this.startNotificationPolling();
          });

          connection.bind("failed", () => {
            this.wsConnected = false;
            console.error("❌ WebSocket connection failed");
            // Start polling as fallback
            this.startNotificationPolling();
          });

          // Check initial connection state
          this.wsConnected = connection.state === "connected";
          if (this.wsConnected) {
            this.$store.dispatch("notifications/setConnected", true);
    } else {
            // If not connected after 3 seconds, start polling
            setTimeout(() => {
              if (!this.wsConnected && !this.pollingInterval) {
                console.log("⏱️ WS not connected after timeout, starting polling...");
                this.startNotificationPolling();
              }
            }, 3000);
          }
        }

        console.log(`📡 Subscribed to global channel: ${channelName}`);
      } catch (error) {
        console.error("Failed to initialize real-time notifications:", error);
        this.startNotificationPolling();
      }
    },

    // ✅ Polling fallback for notifications when WebSocket fails
    startNotificationPolling() {
      if (this.pollingInterval) return; // Already polling
      
      console.log("🔄 Starting notification polling fallback (every 30s)...");
      this.pollingInterval = setInterval(async () => {
        if (this.wsConnected) {
          // WS reconnected, stop polling
          clearInterval(this.pollingInterval);
          this.pollingInterval = null;
          console.log("🛑 Notification polling stopped (WS reconnected)");
          return;
        }
        
        // Fetch latest notifications
        await this.$store.dispatch("notifications/fetchNotifications");
      }, 30000); // Poll every 30 seconds
    },

    // ✅ Handle new notification from WebSocket
    handleNewNotification(data) {
      const notification = data.notification || data;

      // Add to store
      this.$store.dispatch("notifications/addNotification", notification);

      // Play notification sound
      this.playNotificationSound();

      // Show toast notification
      if (this.$toast) {
        this.$toast.success(
          notification.title || notification.message || "إشعار جديد"
        );
      }
    },

    // ✅ Play notification sound
    playNotificationSound() {
      try {
        if (this.notificationAudio) {
          this.notificationAudio.currentTime = 0;
          const playPromise = this.notificationAudio.play();
          
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                console.log("🔊 Notification sound played");
                this.audioEnabled = true;
              })
              .catch((err) => {
                console.warn("⚠️ Could not play notification sound:", err.message);
                // Audio not unlocked yet - will work after user interaction
              });
          }
        }
      } catch (error) {
        console.warn("Error playing notification sound:", error);
      }
    },

    // ✅ Disconnect from real-time channel
    disconnectRealtime() {
      if (this.echoChannel) {
        try {
          const echo = this.$echo?.get();
          const user = this.$store.getters["auth/getUser"];
          if (echo && user?.id) {
            echo.leave(`user.notifications.${user.id}`);
            console.log("📴 Left notifications channel");
          }
        } catch (error) {
          console.error("Error disconnecting from channel:", error);
        }
        this.echoChannel = null;
      }
    },

    logout() {
      // Disconnect from WebSocket before logout
      this.disconnectRealtime();

      // Clear token from cookies and store
      clearAuthToken();
      this.$store.dispatch("auth/logout");

      // Redirect to login
      this.$router.push(this.localePath("/auth/login"));
    },
  },

  head() {
    const head = {
      titleTemplate: `%s - ${this.$t(`app.title`)}`,
      htmlAttrs: { lang: this.$i18n.locale, dir: this.$t(`app.dir`) },
      bodyAttrs: { class: `${this.$t(`app.dir`)} font-body` },
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.$t(`app.description`),
        },
      ],
    };

    return head;
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
    user() {
      return this.$store.getters["auth/getUser"];
    },
    unreadNotificationsCount() {
      return this.$store.getters["notifications/getUnreadCount"] || 0;
    },
    userDisplayName() {
      const user = this.$store.getters["auth/getUser"];
      if (user && user.f_name && user.l_name) {
        const name = `${user.f_name} ${user.l_name}`;
        return name;
      }
      return "User";
    },
    menuSections() {
      const user = this.$store.getters["auth/getUser"];

      return [
        {
          title: this.$t(`sideNav.overView`),
          items: [
            {
              img: `home`,
              link: `/dashboard`,
              name: this.$t(`sideNav.home`),
            },
            {
              img: `available-task`,
              link: `/dashboard/available-tasks`,
              name: this.$t(`sideNav.availableTasks`),
            },
            {
              img: `wish-list`,
              link: `/dashboard/wish-list`,
              name: this.$t(`sideNav.wishList`),
            },
            {
              img: `submitted-tasks`,
              link: `/dashboard/submitted-tasks`,
              name: this.$t(`sideNav.submittedTasks`),
            },
            {
              img: `celebrities`,
              link: `/dashboard/celebrities`,
              name: this.$t(`sideNav.celebrities`),
            },
            {
              img: `my-requests`,
              link: `/dashboard/my-requests`,
              name: this.$t(`sideNav.myRequests`),
            },
            {
              img: `my-orders`,
              link: `/dashboard/orders`,
              name: this.$t(`sideNav.myOrders`),
              show: user?.type !== "user", // 👈 الشرط هنا
            },
          ].filter((item) => item.show !== false),
        },
        {
          title: this.$t(`sideNav.helpCenter`),
          items: [
            {
              img: `our-support`,
              link: `/dashboard/our-support`,
              name: this.$t(`sideNav.OurSupport`),
            },
            {
              img: `terms`,
              link: `/dashboard/terms`,
              name: this.$t(`sideNav.termsOfService`),
            },
          ],
        },
      ];
    },

    filteredMenuSections() {
      return this.menuSections.map((section) => {
        return {
          ...section,
          items: section.items.filter((item) => {
            // استبعد wish-list + submitted-tasks + العناصر اللي show=false
            return (
              item.img !== "wish-list" &&
              item.img !== "submitted-tasks" &&
              item.show !== false
            );
          }),
        };
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.side-bar .link {
  transition: all 0.3s linear;

  img {
    filter: var(--primary-filter);
  }

  &:hover {
    box-shadow: 0px 0px 10px rgba($color: #4c7b67, $alpha: 0.1);

    span {
      color: var(--primary);
    }

    img {
      filter: var(--primary-filter);
    }
  }

  &.nuxt-link-exact-active {
    background: url("/img/side-nav/background.svg") center / cover no-repeat;

    span {
      color: var(--light);
    }

    .icon {
      background-color: rgba($color: #4c7b67, $alpha: 0.7);
    }

    img {
      filter: var(--light-filter);
    }
  }
}

.bottom-sheet .link {
  position: relative;

  &.active-toggle,
  &.nuxt-link-exact-active {
    span {
      color: var(--primary);
    }

    .icon {
      background-color: var(--primary);
    }

    img {
      filter: var(--light-filter);
    }
  }
}

.popup-shape {
  transform: translateY(200%);
  transition: all 0.3s ease-in-out;
  opacity: 0;
  visibility: hidden;

  &.active-nav {
    transform: translateY(0%);
    opacity: 1;
    visibility: visible;
  }
}
</style>
