import { api } from "./api";

export const updateProfile = (data) => api("profile", data);
export const requestVerification = () => api("verify", {});
export const updateEmail = (data) => api("profile/email", data);
export const updatePassword = (data) => api("password", data);
export const getOrders = (id) =>
  api(id ? "orders/" + encodeURIComponent(id) : "orders");
export const cancelOrder = (id) => api("orders/" + id, { status: "Cancelled" });
export const postReview = (data) => api("reviews", data);
export const subscribeToNewsletter = (data) => api("newsletter", data);
