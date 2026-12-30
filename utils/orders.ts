export const formatDate = (date, withTime = false) =>
  new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
export const paymentName = (method) =>
  method === "COD" ? "Cash on delivery" : method;
export const failed = (order) =>
  [order.status, order.payment].some((state) => /failed/i.test(state));
