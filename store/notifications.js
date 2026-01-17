export const state = () => ({
  notifications: [],
  unreadCount: 0,
  isConnected: false,
  isLoading: false,
});

export const mutations = {
  SET_NOTIFICATIONS(state, notifications) {
    state.notifications = notifications;
  },
  ADD_NOTIFICATION(state, notification) {
    // Check if notification already exists
    const exists = state.notifications.some(n => n.id === notification.id);
    if (!exists) {
      state.notifications.unshift(notification);
    }
  },
  SET_UNREAD_COUNT(state, count) {
    state.unreadCount = count;
  },
  INCREMENT_UNREAD_COUNT(state) {
    state.unreadCount++;
  },
  SET_CONNECTED(state, status) {
    state.isConnected = status;
  },
  SET_LOADING(state, status) {
    state.isLoading = status;
  },
  MARK_AS_READ(state, notificationId) {
    const notification = state.notifications.find(n => n.id === notificationId);
    if (notification && !notification.read_at) {
      notification.read_at = new Date().toISOString();
      if (state.unreadCount > 0) {
        state.unreadCount--;
      }
    }
  },
  MARK_ALL_AS_READ(state) {
    const now = new Date().toISOString();
    state.notifications.forEach(notification => {
      if (!notification.read_at) {
        notification.read_at = now;
      }
    });
    state.unreadCount = 0;
  },
  DELETE_NOTIFICATION(state, notificationId) {
    const index = state.notifications.findIndex(n => n.id === notificationId);
    if (index !== -1) {
      const notification = state.notifications[index];
      // Decrease unread count if notification was unread
      if (!notification.read_at && state.unreadCount > 0) {
        state.unreadCount--;
      }
      state.notifications.splice(index, 1);
    }
  },
  REMOVE_NEW_FLAG(state, notificationId) {
    const notification = state.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isNew = false;
    }
  },
};

export const actions = {
  async fetchNotifications({ commit }) {
    commit('SET_LOADING', true);
    try {
      const response = await this.$axios.$get('/notifications');
      
      if (response.status && response.data) {
        const notifications = Array.isArray(response.data) 
          ? response.data 
          : response.data.notifications || [];
        commit('SET_NOTIFICATIONS', notifications);
        
        // Count unread notifications
        const unreadCount = notifications.filter(n => !n.read_at).length;
        commit('SET_UNREAD_COUNT', unreadCount);
      } else {
        commit('SET_NOTIFICATIONS', []);
        commit('SET_UNREAD_COUNT', 0);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      commit('SET_NOTIFICATIONS', []);
    } finally {
      commit('SET_LOADING', false);
    }
  },

  addNotification({ commit }, notification) {
    commit('ADD_NOTIFICATION', {
      ...notification,
      isNew: true,
    });
    commit('INCREMENT_UNREAD_COUNT');
    
    // Remove new flag after animation
    setTimeout(() => {
      commit('REMOVE_NEW_FLAG', notification.id);
    }, 1000);
  },

  setConnected({ commit }, status) {
    commit('SET_CONNECTED', status);
  },

  async markAsRead({ commit }, notificationId) {
    try {
      await this.$axios.$post(`/notifications/${notificationId}/mark-read`);
      commit('MARK_AS_READ', notificationId);
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  },

  async markAllAsRead({ commit }) {
    try {
      await this.$axios.$post('/notifications/mark-all-read');
      commit('MARK_ALL_AS_READ');
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  },

  async deleteNotification({ commit }, notificationId) {
    try {
      await this.$axios.$delete(`/notifications/${notificationId}`);
      commit('DELETE_NOTIFICATION', notificationId);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  },
};

export const getters = {
  getNotifications: state => state.notifications,
  getUnreadCount: state => state.unreadCount,
  isConnected: state => state.isConnected,
  isLoading: state => state.isLoading,
};

