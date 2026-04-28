import { clearTokens } from "../utils/token";

export const logoutUser = () => {
  clearTokens();
  window.location.href = "/login";
};