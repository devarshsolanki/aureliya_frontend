import { formatDate, failed } from "../../utils/orders";
export function OrderTracking({ order }) {
  const cancelled = order.status === "Cancelled";
  // Only the creation timestamp and recorded history are dated milestones.
  const events = [
    { status: "Order placed", time: order.created },
    ...order.history,
  ];
  return (
    <section className="box">
      <h2>
        {cancelled
          ? "Order cancelled"
          : failed(order)
            ? "Order failed"
            : "Order tracking"}
      </h2>
      {order.tracking && (
        <p className="break-words">
          Courier and tracking number <strong>{order.tracking}</strong>
        </p>
      )}
      <ol className="order-timeline">
        {events.map((event, index) => (
          <li key={index}>
            <strong>{event.status}</strong>
            <time
              dateTime={event.time}
              className="block text-body-sm text-on-surface-variant"
            >
              {formatDate(event.time, true)}
            </time>
          </li>
        ))}
      </ol>
      {order.status !== events[events.length - 1].status && (
        <p>Current status · {order.status}</p>
      )}
    </section>
  );
}
