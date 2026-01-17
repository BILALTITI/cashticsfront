<template>
  <div class="p-4">
    <!-- Header -->
    <div
      class="flex items-center gap-4 border-b border-[#E7EDED] mb-6 pb-4 content-center lg:flex-nowrap flex-wrap"
    >
      <button @click="goBack" class="w-10 h-10 flex">
        <img
          src="/img/icons/back.svg"
          class="w-full h-full object-contain rtl:-scale-x-100"
        />
      </button>
      <CustomHeading
        :title="$t('sideNav.TicketDetails')"
        class="lg:mb-0 mb-0"
      />

      <button
        @click="closeTicket"
        class="w-fit py-3 px-4 bg-primary rounded-full text-light font-medium text-base ltr:ml-auto rtl:mr-auto"
      >
        {{ $t(`buttons.EndConversationAndCloseTicket`) }}
      </button>
    </div>

    <div
      class="flex-data w-full p-5 bg-[#F8FAFA] rounded-xl flex items-center content-center gap-3 justify-between"
    >
      <div class="data">
        <h2 class="text-lg font-bold mb-3">{{ ticket?.title }}</h2>
        <p v-if="ticket?.created_at" class="text-sm text-gray">
          {{ $t("Opened at") }}: {{ ticket?.created_at || "" }}
        </p>
      </div>

      <span
        class="ml-auto text-primary bg-primary/20 rounded-full py-2 px-3 w-fit text-base font-medium"
      >
        {{ ticket?.status }}
      </span>
    </div>

    <!-- Messages List -->
    <div
      ref="messagesContainer"
      class="bg-[#FAFBFB] rounded-2xl p-4 lg:p-6 h-[450px] overflow-y-auto mb-4 chat-container"
    >
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="mb-6 flex items-start gap-4"
        :class="msg.message_from === 'user' ? 'flex-row' : 'flex-row-reverse'"
      >
        <!-- صورة المرسل -->
        <div class="flex-shrink-0">
          <!-- صورة اليوزر (على اليمين) -->
          <div
            v-if="msg.message_from === 'user'"
            class="w-12 h-12 rounded-full overflow-hidden border-2 border-primary"
          >
            <img
              :src="userImage || '/img/side-nav/user.svg'"
              class="w-full h-full object-cover"
              :alt="$t('app.title')"
            />
          </div>
          <!-- صورة الدعم (على الشمال) -->
          <div
            v-else
            class="w-12 h-12 rounded-full overflow-hidden"
          >
            <img
              src="/img/contact-us.svg"
              class="w-full h-full object-cover"
              :alt="$t('sideNav.OurSupport')"
            />
          </div>
        </div>

        <!-- محتوى الرسالة -->
        <div
          class="flex-1 max-w-[calc(100%-70px)]"
          :class="msg.message_from === 'user' ? 'text-right' : 'text-left'"
        >
          <!-- اسم المرسل والوقت (فوق الرسالة) -->
          <div
            class="flex items-center gap-3 mb-2 px-1"
            :class="msg.message_from === 'user' ? 'flex-row' : 'flex-row-reverse'"
          >
            <p class="text-base font-bold text-primary">
              {{ msg.message_from === 'user' ? (msg.sender?.username || $t('You')) : $t('sideNav.OurSupport') }}
            </p>
            <span class="text-xs text-gray">{{ msg.created_at }}</span>
          </div>

          <!-- فقاعة الرسالة -->
          <div
            :class="[
              'inline-block lg:p-5 p-4 rounded-2xl shadow-sm lg:min-w-[400px]',
              msg.message_from === 'user'
                ? 'bg-primary text-white ltr:rounded-tr-none rtl:rounded-br-none'
                : 'bg-white text-dark ltr:rounded-tl-none rtl:rounded-bl-none border border-[#E7EDED]',
            ]"
          >
            <!-- نص الرسالة -->
            <p
              class="lg:text-lg text-base font-normal leading-relaxed"
              :class="msg.message_from === 'user' ? 'text-white' : 'text-dark'"
            >
              {{ msg.message }}
            </p>

            <!-- المرفقات -->
            <div
              v-if="msg.attachments && (Array.isArray(msg.attachments) ? msg.attachments.length : msg.attachments)"
              class="mt-3 flex flex-wrap gap-2"
            >
              <img
                :src="Array.isArray(msg.attachments) ? msg.attachments[0] : msg.attachments"
                class="max-w-[200px] h-auto rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                :class="msg.message_from === 'user' ? 'border border-white/30' : 'border border-[#E7EDED]'"
                :alt="$t(`app.title`)"
                @click="selectedImage = Array.isArray(msg.attachments) ? msg.attachments[0] : msg.attachments"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- رسالة فارغة -->
      <div
        v-if="messages.length === 0"
        class="h-full flex items-center justify-center"
      >
        <p class="text-gray text-center">
          {{ $t('NoMessagesYet') || 'لا توجد رسائل بعد' }}
        </p>
      </div>
    </div>

    <!-- Input Area -->
    <div class="flex items-center gap-2 pt-6 mt-5 border-t border-[#E7EDED]">
      <div class="input-contain relative z-10" style="width: calc(100% - 60px)">
        <input
          v-model="newMessage"
          type="text"
          placeholder="Write here..."
          class="w-full lg:h-[60px] h-[50px] border border-[#D7DCDC] rounded-full ltr:pl-6 ltr:pr-[80px] rtl:pl-[80px] rtl:pr-6 text-dark font-normal placeholder:text-gray placeholder:text-base placeholder:font-normal bg-[#FDFFFF] focus:outline-none"
          @keyup.enter="sendMessage"
        />

        <div class="absolute ltr:right-[6px] rtl:left-[6px] top-[6px]">
          <input
            type="file"
            ref="fileInput"
            @change="handleFile"
            class="hidden"
            accept=".png,.jpg,.jpeg"
          />

          <customButton
            width="opacity-bk no-word lg:w-[160px] mt-0"
            :title="
              attachment ? $t('buttons.Attached') : $t('buttons.AttachFile')
            "
            :isLoading="isLoading"
            :img="attachment ? '/img/icons/check.svg' : '/img/icons/attach.svg'"
            @click="$refs.fileInput.click()"
            type="submit"
          />
        </div>
      </div>

      <button
        @click="sendMessage"
        :disabled="isLoading"
        class="lg:w-[60px] w-[50px] lg:h-[60px] h-[50px] bg-primary rounded-full flex items-center content-center justify-center"
      >
        <span v-if="isLoading" class="loader-shape"></span>
        <img
          v-else
          src="/img/icons/send.svg"
          class="w-1/2 h-1/2 object-contain rtl:scale-x-[-1]"
        />
      </button>
    </div>

    <div
      v-if="selectedImage"
      class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
    >
      <div class="relative">
        <img
          :src="selectedImage"
          class="max-w-[90vw] max-h-[90vh] rounded-lg"
          alt="Preview"
        />
        <button
          @click="selectedImage = null"
          class="absolute top-2 right-2 bg-white rounded-full text-red-900 w-[20px] h-[20px] flex items-center content-center justify-center text-base"
        >
          ✕
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "topNav",
  scrollToTop: true,

  data() {
    return {
      ticket: null,
      messages: [],
      newMessage: "",
      attachment: null,
      isLoading: false,
      ticketId: this.$route.params.id,
      userId: 2,
      selectedImage: null,
      echoChannel: null,
      messageAudio: null,
      audioEnabled: false,
      pollingInterval: null,
      wsConnected: false,
    };
  },

  mounted() {
    this.getTicketDetails();
    
    // Initialize message sound
    if (process.client) {
      this.messageAudio = new Audio('/sounds/notification.mp3');
      this.messageAudio.volume = 0.5;
      this.messageAudio.load();
      
      // Enable audio on interaction
      this.enableAudioOnInteraction();
      
      // Initialize real-time with retry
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
    if (process.client && this.unlockAudio) {
      document.removeEventListener('click', this.unlockAudio);
      document.removeEventListener('touchstart', this.unlockAudio);
    }
  },

  methods: {
    // ✅ Enable audio after user interaction (browser policy)
    enableAudioOnInteraction() {
      const unlockAudio = () => {
        if (this.messageAudio && !this.audioEnabled) {
          this.messageAudio.play()
            .then(() => {
              this.messageAudio.pause();
              this.messageAudio.currentTime = 0;
              this.audioEnabled = true;
              console.log('🔊 Chat audio unlocked');
            })
            .catch(() => {});
        }
        if (this.audioEnabled) {
          document.removeEventListener('click', unlockAudio);
          document.removeEventListener('touchstart', unlockAudio);
        }
      };
      
      document.addEventListener('click', unlockAudio);
      document.addEventListener('touchstart', unlockAudio);
      this.unlockAudio = unlockAudio;
    },

    // ✅ Initialize with retry mechanism
    initWithRetry(retries = 5) {
      const echo = this.$echo?.get();
      
      if (echo && this.ticketId) {
        this.initRealtimeMessages();
      } else if (retries > 0) {
        console.log(`⏳ Waiting for echo... retries left: ${retries}`);
        setTimeout(() => {
          this.initWithRetry(retries - 1);
        }, 1500);
      } else {
        console.warn("❌ Could not initialize real-time messages after retries");
      }
    },

    // ✅ Initialize real-time messages
    initRealtimeMessages() {
      if (this.echoChannel) {
        console.log("Already subscribed to ticket channel");
        return;
      }

      try {
        const echo = this.$echo?.get();
        
        if (!echo) {
          console.warn("Echo not initialized, starting polling fallback...");
          this.startPolling();
          return;
        }

        const channelName = `ticket.${this.ticketId}`;
        console.log(`🔄 Attempting to subscribe to: private-${channelName}`);

        // Subscribe to the private ticket channel
        this.echoChannel = echo.private(channelName)
          // Listen with dot prefix (Laravel style)
          .listen('.message.created', (data) => {
            console.log('💬 [.message.created] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('.MessageCreated', (data) => {
            console.log('💬 [.MessageCreated] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('.TicketMessageCreated', (data) => {
            console.log('💬 [.TicketMessageCreated] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('.ticket.reply', (data) => {
            console.log('💬 [.ticket.reply] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('.TicketReply', (data) => {
            console.log('💬 [.TicketReply] New message:', data);
            this.handleNewMessage(data);
          })
          // Listen without dot prefix
          .listen('MessageCreated', (data) => {
            console.log('💬 [MessageCreated] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('TicketMessageCreated', (data) => {
            console.log('💬 [TicketMessageCreated] New message:', data);
            this.handleNewMessage(data);
          })
          .listen('TicketReply', (data) => {
            console.log('💬 [TicketReply] New message:', data);
            this.handleNewMessage(data);
          });

        // Monitor connection state
        if (echo.connector?.pusher?.connection) {
          const connection = echo.connector.pusher.connection;
          
          connection.bind('connected', () => {
            console.log('✅ WebSocket connected for ticket');
            this.wsConnected = true;
            // Stop polling if WS connected
            if (this.pollingInterval) {
              clearInterval(this.pollingInterval);
              this.pollingInterval = null;
              console.log('🛑 Polling stopped (WS connected)');
            }
          });
          
          connection.bind('disconnected', () => {
            console.log('❌ WebSocket disconnected');
            this.wsConnected = false;
            // Start polling as fallback
            this.startPolling();
          });
          
          connection.bind('failed', () => {
            console.error('❌ WebSocket connection failed');
            this.wsConnected = false;
            // Start polling as fallback
            this.startPolling();
          });
          
          connection.bind('error', (err) => {
            console.error('❌ WebSocket error:', err);
          });

          // Check initial state
          this.wsConnected = connection.state === 'connected';
          console.log(`📡 Connection state: ${connection.state}`);
          
          // If not connected after 3 seconds, start polling
          if (!this.wsConnected) {
            setTimeout(() => {
              if (!this.wsConnected && !this.pollingInterval) {
                console.log('⏱️ WS not connected after timeout, starting polling...');
                this.startPolling();
              }
            }, 3000);
          }
        }

        console.log(`📡 Subscribed to channel: private-${channelName}`);
      } catch (error) {
        console.error("Failed to initialize real-time messages:", error);
        this.startPolling();
      }
    },

    // ✅ Polling fallback for when WebSocket fails
    startPolling() {
      if (this.pollingInterval) return; // Already polling
      
      console.log('🔄 Starting polling fallback (every 5s)...');
      this.pollingInterval = setInterval(async () => {
        if (this.wsConnected) {
          // WS reconnected, stop polling
          clearInterval(this.pollingInterval);
          this.pollingInterval = null;
          console.log('🛑 Polling stopped (WS reconnected)');
          return;
        }
        
        await this.checkForNewMessages();
      }, 5000);
    },

    // ✅ Check for new messages via API
    async checkForNewMessages() {
      try {
        const res = await this.$axios.$get(`/show/ticket/${this.ticketId}`);
        if (res.status && res.data?.messages) {
          const newMessages = res.data.messages;
          const lastMessageId = this.messages.length > 0 ? this.messages[this.messages.length - 1].id : 0;
          
          // Find messages newer than what we have
          const newOnes = newMessages.filter(m => m.id > lastMessageId);
          
          if (newOnes.length > 0) {
            newOnes.forEach(msg => {
              if (!this.messages.some(m => m.id === msg.id)) {
                this.messages.push(msg);
                if (msg.message_from !== 'user') {
                  this.playMessageSound();
                  if (this.$toast) {
                    this.$toast.info(this.$i18n?.locale === 'ar' ? 'رسالة جديدة' : 'New message');
                  }
                }
              }
            });
            this.scrollToBottom();
          }
        }
      } catch (error) {
        console.warn('Error checking for new messages:', error);
      }
    },

    // ✅ Handle new message from WebSocket
    handleNewMessage(data) {
      const message = data.message || data;
      
      // Check if message already exists (prevent duplicates)
      const exists = this.messages.some(m => m.id === message.id);
      if (exists) return;

      // Only play sound and add if message is from admin/support (not from current user)
      if (message.message_from !== 'user') {
        // Play message sound
        this.playMessageSound();
        
        // Show toast notification
        if (this.$toast) {
          this.$toast.info(
            this.$i18n?.locale === 'ar' ? 'رسالة جديدة' : 'New message'
          );
        }
      }

      // Add message to list
      this.messages.push(message);
      
      // Scroll to bottom
      this.scrollToBottom();
    },

    // ✅ Play message sound
    playMessageSound() {
      try {
        if (this.messageAudio) {
          this.messageAudio.currentTime = 0;
          const playPromise = this.messageAudio.play();
          
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                console.log('🔊 Message sound played');
                this.audioEnabled = true;
              })
              .catch(err => {
                console.warn('⚠️ Could not play message sound:', err.message);
              });
          }
        }
      } catch (error) {
        console.warn('Error playing message sound:', error);
      }
    },

    // ✅ Disconnect from real-time channel
    disconnectRealtime() {
      if (this.echoChannel) {
        try {
          const echo = this.$echo?.get();
          if (echo) {
            echo.leave(`ticket.${this.ticketId}`);
            console.log('📴 Left ticket channel');
          }
        } catch (error) {
          console.error('Error disconnecting from channel:', error);
        }
        this.echoChannel = null;
      }
    },

    async getTicketDetails() {
      try {
        const res = await this.$axios.$get(`/show/ticket/${this.ticketId}`);
        if (res.status) {
          this.ticket = res.data;
          this.messages = res.data.messages;
          this.scrollToBottom();
        }
      } catch (error) {
        console.error(error);
      }
    },

    isSender(msg) {
      return msg.sender && msg.sender.id === this.userId;
    },

    handleFile(e) {
      this.attachment = e.target.files[0];
    },

    async sendMessage() {
      if (!this.newMessage && !this.attachment) return;

      const formData = new FormData();
      formData.append("message", this.newMessage);
      if (this.attachment) {
        formData.append("attachments[0]", this.attachment);
      }

      try {
        this.isLoading = true;
        const res = await this.$axios.$post(
          `/reply/${this.ticketId}`,
          formData
        );

        if (res.status) {
          // 👇 هنا تحط الكود
          this.messages.push({
            id: Date.now(),
            message: this.newMessage,
            created_at: new Date().toLocaleString(),
            sender: this.$store.getters["auth/user"], // بيانات اليوزر
            message_from: "user",
            attachments: this.attachment
              ? [URL.createObjectURL(this.attachment)]
              : [], // الصورة تظهر مباشرة
          });

          this.newMessage = "";
          this.attachment = null;
          this.$refs.fileInput.value = null;
          this.scrollToBottom();
        }
      } catch (error) {
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },
    async closeTicket() {
      try {
        const res = await this.$axios.$post(`/close/ticket/${this.ticketId}`);
        if (res.status) {
          this.ticket.status = "Closed";
        }
      } catch (error) {
        console.error(error);
      }
    },

    scrollToBottom() {
      this.$nextTick(() => {
        if (this.$refs.messagesContainer) {
          this.$refs.messagesContainer.scrollTop =
            this.$refs.messagesContainer.scrollHeight;
        }
      });
    },

    goBack() {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        this.$router.push(this.localePath("/"));
      }
    },
  },

  computed: {
    userImage() {
      const user = this.$store.getters["auth/getUser"];
      return user?.image || null;
    },
  },

  head() {
    return { title: this.$t("sideNav.TicketDetails") };
  },
};
</script>

<style lang="scss">
.loader-shape {
  width: 20px;
  height: 20px;
  border: 2px solid var(--light);
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// Chat container scrollbar styling
.chat-container {
  scrollbar-width: thin;
  scrollbar-color: var(--primary) #f1f1f1;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--primary);
    border-radius: 10px;
    opacity: 0.5;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--primary);
    opacity: 0.8;
  }
}

// Message animation
@keyframes messageIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.chat-container > div {
  animation: messageIn 0.3s ease-out;
}
</style>
