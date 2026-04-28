import { apiFetch } from "@/lib/api";
import { setTokens } from "../utils/token";

export const loginUser = async (data) => {
  const res = await apiFetch("/token/", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Login failed");

  const json = await res.json();

  setTokens(json.access, json.refresh);

  return json;
};