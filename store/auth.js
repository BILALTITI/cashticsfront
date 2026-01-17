import Cookies from "js-cookie";
const COOKIE_NAME = "auth_token";

// Extract only essential user fields to store in cookie (to avoid size limit)
const getEssentialUserData = (user) => {
  if (!user) return null;
  return {
    id: user.id,
    uuid: user.uuid,
    email: user.email,
    f_name: user.f_name,
    l_name: user.l_name,
    phone: user.phone,
    image: user.image,
    type: user.type,
  };
};

export const state = () => ({
  token: null,
  user: null,
  isAuthenticated: false,
});

export const mutations = {
  SET_TOKEN(state, token) {
    state.token = token;
    state.isAuthenticated = !!token;
  },
  SET_USER(state, user) {
    state.user = user;
  },
  CLEAR_AUTH(state) {
    state.token = null;
    state.user = null;
    state.isAuthenticated = false;
  },
};

export const actions = {
  // تهيئة البيانات بعد الريفريش (يدعم SSR)
  initAuth({ commit }, req) {
    let token = null;
    let user = null;

    if (process.server && req && req.headers.cookie) {
      const cookieparser = require("cookieparser");
      const parsed = cookieparser.parse(req.headers.cookie);
      token = parsed[COOKIE_NAME] || null;
      try {
        user = parsed.user ? JSON.parse(parsed.user) : null;
      } catch (e) {
        console.error("Error parsing user cookie:", e);
        user = null;
      }
    } else if (process.client) {
      token = Cookies.get(COOKIE_NAME);
      try {
        user = Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null;
      } catch (e) {
        console.error("Error parsing user cookie:", e);
        user = null;
      }
    }

    if (token) {
      commit("SET_TOKEN", token);
    }
    if (user) {
      commit("SET_USER", user);
    }
  },

  setToken({ commit }, token) {
    if (process.client) {
      Cookies.set(COOKIE_NAME, token, { expires: 7 });
    }
    commit("SET_TOKEN", token);
  },

  setUser({ commit }, user) {
    if (process.client) {
      // Store only essential data in cookie to avoid size limit
      const essentialData = getEssentialUserData(user);
      Cookies.set("user", JSON.stringify(essentialData), { expires: 7 });
    }
    // Store full user data in state
    commit("SET_USER", user);
  },

  logout({ commit }) {
    if (process.client) {
      Cookies.remove(COOKIE_NAME);
      Cookies.remove("user");
    }
    commit("CLEAR_AUTH");
  },

  // Refresh user data from API using profile endpoint
  async refreshUser({ commit, state }) {
    if (!state.token || !state.user?.uuid) return null;
    
    try {
      const response = await this.$axios.$get(`/show/profile/${state.user.uuid}`);
      if (response?.data || response) {
        const user = response.data || response;
        if (process.client) {
          const essentialData = getEssentialUserData(user);
          Cookies.set("user", JSON.stringify(essentialData), { expires: 7 });
        }
        commit("SET_USER", user);
        return user;
      }
    } catch (error) {
      console.error("Failed to refresh user data:", error);
    }
    return null;
  },
};

export const getters = {
  isAuthenticated: (state) => state.isAuthenticated,
  getToken: (state) => state.token,
  getUser: (state) => state.user,
};
