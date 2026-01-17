import { clearAuthToken, getAuthToken } from '@/plugins/auth';

export default ({ store, $axios, i18n, $auth, app, router, localePath }) => {
  $axios.onResponse(response => {
    if (store.getters['errors/serverErrors'] !== null) {
      store.dispatch('errors/ClearServerErrors');
    }

    return response;
  });
  $axios.onRequest(config => {
    config.headers.common['X-locale'] = i18n.locale;
    config.headers.common['Accept-Language'] = i18n.locale;

    // Add Authorization header if token exists
    const token = getAuthToken();
    if (token) {
      config.headers.common['Authorization'] = `Bearer ${token}`;
    }

    // Also try to get token from store if available
    if (store && store.getters && store.getters['auth/getToken']) {
      const storeToken = store.getters['auth/getToken'];
      if (storeToken && !config.headers.common['Authorization']) {
        config.headers.common['Authorization'] = `Bearer ${storeToken}`;
      }
    }

    return config;
  });

  $axios.onError(err => {
    if (err.response && err.response.status === 403) {
      app.$toast.error(err.response.data.error || 'Access forbidden').goAway(2000);
      if (typeof $auth !== 'undefined' && $auth.logout) {
        $auth.logout();
      }
    }
    if (err.response && err.response.status === 401) {
      // Clear invalid token and redirect to login
      clearAuthToken();

      // Clear from store
      if (store && store.dispatch) {
        store.dispatch('auth/logout');
      }

      app.$toast.error(err.response.data.error || 'Unauthorized access').goAway(2000);

      // Redirect to login page
      if (router) {
        router.push(router.resolve(router.currentRoute).href);
      }
    }
    // if (err.response && err.response.status === 422) {
    //   app.$toast.error(err.response.data.message).goAway(2000);
    // }

    if (err.response && err.response.data.message) {
      app.$toast.error(err.response.data.message).goAway(2000);
    }

    if (err.response && err.response.data && err.response.data.errors) {
      store.dispatch('errors/SetServerErrors', err.response.data.errors);
    }
  });
};
