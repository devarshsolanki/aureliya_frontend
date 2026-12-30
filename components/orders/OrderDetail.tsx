import { money, imageSrc } from "../../utils/format";
import { cancelOrder } from "../../services/customer";
import { SubmitButton } from "../ui/FormControls";
import { formatDate, paymentName, failed } from "../../utils/orders";
import { OrderStatus } from "./OrderStatus";
import { OrderTracking } from "./OrderTracking";
function Items({ items }) {
  return (
    <ul className="order-items divide-y divide-outline-variant">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3 sm:gap-5 py-4 items-center">
          {item.image ? (
            <img
              className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 object-cover rounded"
              src={imageSrc(item.image)}
              alt=""
              loading="lazy"
            />
          ) : (
            <span className="material-symbols-outlined" aria-hidden="true">
              inventory_2
            </span>
          )}
          <div className="min-w-0 flex-1 break-words">
            <h3>{item.name}</h3>
            <p className="text-body-sm text-on-surface-variant">{item.size}</p>
            <p className="text-body-sm">
              Qty {item.qty} × {money(item.price)}
            </p>
          </div>
          <strong className="tabular-nums">
            {money(item.price * item.qty)}
          </strong>
        </li>
      ))}
    </ul>
  );
}

function OrderHeader({ order }) {
  return (
    <div className="row border-b border-outline-variant pb-4">
      <div className="min-w-0">
        <p className="text-label-md text-on-surface-variant">
          {formatDate(order.created)}
        </p>
        <h2 className="font-title text-title-sm break-all">
          Order #{order.id}
        </h2>
      </div>
      <OrderStatus order={order} />
    </div>
  );
}

export function OrderCard({ order }) {
  return (
    <article className="box">
      <OrderHeader order={order} />
      <Items items={order.items} />
      <div className="row border-t border-outline-variant pt-4">
        <div>
          <p className="text-body-sm">
            {paymentName(order.method)} · {order.payment}
          </p>
          <strong>Order total {money(order.total)}</strong>
        </div>
        <a className="outlineBtn" href={"/orders/" + order.id}>
          View Order Details
        </a>
      </div>
    </article>
  );
}

export function OrderDetail({ order, ctx, reload, admin = false }) {
  const Heading = admin ? "h2" : "h1";
  const a = order.address;
  const cancellable =
    !failed(order) &&
    ["Awaiting payment", "Pending", "Processing"].includes(order.status);
  function cancel() {
    if (!confirm("Cancel this order?")) return;
    ctx.run(async () => {
      await cancelOrder(order.id);
      reload();
      ctx.toast("Order cancelled");
    });
  }
  return (
    <>
      <div className="row">
        <Heading>
          {ctx.path === "order-success" &&
          !failed(order) &&
          !["Cancelled", "Awaiting payment"].includes(order.status)
            ? "Order Confirmed!"
            : "Order Details"}
        </Heading>
        {!admin && (
          <a href="/orders" className="link">
            All orders
          </a>
        )}
      </div>
      <section className="box">
        <OrderHeader order={order} />
        <Items items={order.items} />
        <dl className="border-t border-outline-variant pt-4 space-y-2 tabular-nums">
          <div className="row">
            <dt>Subtotal</dt>
            <dd>{money(order.total + order.discount - order.shipping)}</dd>
          </div>
          <div className="row">
            <dt>Discount {order.coupon}</dt>
            <dd>
              {order.discount ? "−" : ""}
              {money(order.discount)}
            </dd>
          </div>
          <div className="row">
            <dt>Shipping</dt>
            <dd>{order.shipping ? money(order.shipping) : "Free"}</dd>
          </div>
          <div className="row font-bold text-title-lg">
            <dt>Total</dt>
            <dd>{money(order.total)}</dd>
          </div>
        </dl>
      </section>
      <div className="grid sm:grid-cols-2 gap-5 items-start">
        <OrderTracking order={order} />
        <div className="stack min-w-0">
          <section className="box">
            <h2>Delivery address</h2>
            <address className="not-italic break-words">
              <strong>{a.name}</strong>
              <br />
              {a.street}
              <br />
              {a.city}, {a.state} {a.pin}
              <br />
              {a.phone}
            </address>
          </section>
          <section className="box">
            <h2>Payment</h2>
            <div className="row">
              <span>{paymentName(order.method)}</span>
              <strong>{order.payment}</strong>
            </div>
            {order.paymentId && (
              <p className="text-body-sm break-all">
                Payment ID {order.paymentId}
              </p>
            )}
          </section>
        </div>
      </div>
      <div className="row">
        {!admin && (
          <a href="/shop" className="btn">
            Continue Shopping
          </a>
        )}
        {!admin && cancellable && (
          <SubmitButton className="outlineBtn" onClick={cancel} busy={ctx.busy}>
            Cancel order
          </SubmitButton>
        )}
      </div>
    </>
  );
}
