import { apiFetch } from "@/lib/api";
import { refreshToken } from "./refresh";

export const authFetch = async (endpoint, options = {}) => {
  let res = await apiFetch(endpoint, options);

  // token expired
  if (res.status === 401) {
    const newAccess = await refreshToken();

    if (!newAccess) return res;

    res = await apiFetch(endpoint, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${newAccess}`,
      },
    });
  }

  return res;
};