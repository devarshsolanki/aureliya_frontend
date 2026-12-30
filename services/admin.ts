import { api } from "./api";
export const getAdminData = (path: string) => api("admin" + path);

export function saveRecord(endpoint: string, data?: unknown) {
  // Order transitions use the shared orders endpoint.
  const path = endpoint.startsWith("orders/") ? endpoint : "admin/" + endpoint;
  return api(path, data, data ? "POST" : "DELETE");
}
