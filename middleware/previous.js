export default function ({ route, store }) {
  if (process.client) {
    store.commit('SET_PREVIOUS_ROUTE', route.fullPath);
  }
}
