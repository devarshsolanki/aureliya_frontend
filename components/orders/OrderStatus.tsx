import { failed } from "../../utils/orders";
export function OrderStatus({ order }) {
  const terminal = order.status === "Cancelled" || failed(order);
  const [icon, color] = terminal
    ? ["cancel", "bg-error/10 text-error"]
    : order.status === "Delivered"
      ? ["check_circle", "bg-forest-green text-white"]
      : order.status === "Shipped"
        ? ["local_shipping", "bg-primary text-on-primary"]
        : ["schedule", "bg-surface-container text-primary"];
  return (
    <span className={"account-badge inline-flex items-center gap-1 " + color}>
      <span className="material-symbols-outlined text-base" aria-hidden="true">
        {icon}
      </span>
      {order.status}
    </span>
  );
}
