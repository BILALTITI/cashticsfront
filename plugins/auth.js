// plugins/auth.js
import Cookies from "js-cookie";

export function setAuthToken(token) {
  Cookies.set("auth_token", token, { expires: 7 }); // 7 أيام
}

export function getAuthToken() {
  return Cookies.get("auth_token");
}

export function clearAuthToken() {
  Cookies.remove("auth_token");
}
