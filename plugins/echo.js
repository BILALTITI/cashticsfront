import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Make Pusher available globally for Echo
if (typeof window !== 'undefined') {
  window.Pusher = Pusher;
  // Enable Pusher logging for debugging
  Pusher.logToConsole = process.env.NODE_ENV !== 'production';
}

export default function ({ store, $axios }, inject) {
  // Only run on client side
  if (process.server) return;

  let echoInstance = null;
  let reconnectAttempts = 0;
  const maxReconnectAttempts = 5;

  const initEcho = () => {
    // Get auth token from store
    const token = store.getters['auth/getToken'];

    if (!token) {
      console.warn('⚠️ No auth token available for Echo');
      return null;
    }

    // If Echo instance already exists and connected, return it
    if (echoInstance) {
      const state = echoInstance.connector?.pusher?.connection?.state;
      if (state === 'connected' || state === 'connecting') {
        return echoInstance;
      }
      // Disconnect old instance if not connected
      echoInstance.disconnect();
      echoInstance = null;
    }

    try {
      console.log('🚀 Initializing Echo with Reverb...');

      echoInstance = new Echo({
        broadcaster: 'pusher',
        key: 'bgnn1pflh8lexma3uvcr',
        cluster: 'mt1',
        wsHost: 'backend.cashtics.com',
        wsPort: 443,
        wssPort: 443,
        forceTLS: true,
        disableStats: true,
        enabledTransports: ['ws', 'wss'],
        authEndpoint: 'https://backend.cashtics.com/api/broadcasting/auth',
        auth: {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        },
      });

      // Log connection events
      if (echoInstance.connector?.pusher?.connection) {
        const connection = echoInstance.connector.pusher.connection;

        connection.bind('connecting', () => {
          console.log('🔄 WebSocket connecting...');
        });

        connection.bind('connected', () => {
          console.log('✅ WebSocket connected!');
          reconnectAttempts = 0;
        });

        connection.bind('disconnected', () => {
          console.log('🔌 WebSocket disconnected');
        });

        connection.bind('failed', () => {
          console.error('❌ WebSocket connection failed');
          handleReconnect();
        });

        connection.bind('error', (err) => {
          console.error('❌ WebSocket error:', err);
        });

        connection.bind('state_change', (states) => {
          console.log(`📡 WebSocket state: ${states.previous} → ${states.current}`);
        });
      }

      console.log('✅ Echo initialized successfully');
      return echoInstance;
    } catch (error) {
      console.error('❌ Failed to initialize Echo:', error);
      return null;
    }
  };

  const handleReconnect = () => {
    if (reconnectAttempts < maxReconnectAttempts) {
      reconnectAttempts++;
      const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
      console.log(`🔄 Attempting reconnect in ${delay}ms (attempt ${reconnectAttempts}/${maxReconnectAttempts})`);

      setTimeout(() => {
        if (echoInstance) {
          echoInstance.disconnect();
          echoInstance = null;
        }
        initEcho();
      }, delay);
    }
  };

  const getEcho = () => {
    if (!echoInstance) {
      return initEcho();
    }
    return echoInstance;
  };

  const disconnectEcho = () => {
    if (echoInstance) {
      echoInstance.disconnect();
      echoInstance = null;
      reconnectAttempts = 0;
      console.log('🔌 Echo disconnected');
    }
  };

  const getConnectionState = () => {
    return echoInstance?.connector?.pusher?.connection?.state || 'disconnected';
  };

  // Inject Echo utilities
  inject('echo', {
    init: initEcho,
    get: getEcho,
    disconnect: disconnectEcho,
    getState: getConnectionState,
  });
}

