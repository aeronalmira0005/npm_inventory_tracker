import { apiFetch } from "@/lib/api";

export const getProducts = () => apiFetch("/products/");
export const createProduct = (data) =>
  apiFetch("/products/", {
    method: "POST",
    body: JSON.stringify(data),
  });