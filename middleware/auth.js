export default async function ({ redirect, app, store, route, req }) {
  const publicPages = ['/', '/about', '/contact'];
  if (publicPages.includes(route.path)) return;

  if (route.path.startsWith('/auth/')) return;

  // تهيئة البيانات بعد الريفريش (SSR + Client)
  if (store && store.dispatch) {
    await store.dispatch('auth/initAuth', req);
  }

  const token = store.getters['auth/getToken'];

  if (!token && route.path.includes('dashboard')) {
    if (store && store.dispatch) {
      store.dispatch('auth/logout');
      return redirect(app.localePath('/auth/login'));
    }
  }
}
