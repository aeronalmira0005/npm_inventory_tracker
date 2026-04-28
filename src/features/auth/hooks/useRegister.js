import { apiFetch } from "@/lib/api";

export const registerUser = async (data) => {
  const res = await apiFetch("/users/register/", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Register failed");

  return res.json();
};