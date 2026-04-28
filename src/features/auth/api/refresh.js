import { apiFetch } from "@/lib/api";
import { getRefresh, setTokens, clearTokens } from "../utils/token";

export const refreshToken = async () => {
  const refresh = getRefresh();

  if (!refresh) {
    clearTokens();
    return null;
  }

  const res = await apiFetch("/token/refresh/", {
    method: "POST",
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    clearTokens();
    return null;
  }

  const data = await res.json();

  setTokens(data.access, refresh);

  return data.access;
};