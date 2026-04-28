const BASE_URL = "http://localhost:8000/api";

export const apiFetch = async (endpoint, options = {}) => {
  const access = localStorage.getItem("access");
  const isAuthEndpoint =
    endpoint.includes("/token/") ||
    endpoint.includes("/register");

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(access && !isAuthEndpoint && {
        Authorization: `Bearer ${access}`,
      }),
      ...options.headers,
    },
  });

  return res;
};