import { money } from "../../utils/format";
import { values } from "../../utils/forms";
import { SubmitButton } from "../../components/ui/FormControls";
import { Thumb, Badge } from "../../components/admin/AdminUI";
import { OrderDetail } from "../../components/orders/OrderDetail";
import { Data } from "../../components/admin/AdminData";
import { Listing } from "../../components/admin/Listing";
function Order({ admin, id }) {
  return (
    <Data path={"/orders/" + id} revision={admin.revision}>
      {(order) => (
        <>
          <p className="text-label-lg">
            {order.user.name} · {order.user.email} · {order.user.phone}
          </p>
          <OrderDetail
            admin
            order={order}
            ctx={admin.ctx}
            reload={admin.refresh}
          />
          <Transitions admin={admin} order={order} />
        </>
      )}
    </Data>
  );
}

function Transitions({ admin, order }) {
  const next = {
    Pending: "Processing",
    Processing: "Shipped",
    Shipped: "Delivered",
  }[order.status];
  const canCancel = ["Awaiting payment", "Pending", "Processing"].includes(
    order.status,
  );
  function change(status, tracking?) {
    if (
      !confirm(
        "Confirm " +
          (status === "Refund" ? "refund request" : status) +
          " for order #" +
          order.id +
          "?",
      )
    )
      return;
    admin.save(
      "orders/" + order.id,
      { status, tracking },
      undefined,
      "Order updated",
    );
  }
  return (
    <div className="stack">
      {next && (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            change(next, values(e).tracking);
          }}
        >
          {next === "Shipped" && (
            <label>
              Courier and tracking number
              <input
                required
                name="tracking"
                maxLength={120}
                className="field"
              />
            </label>
          )}
          <SubmitButton busy={admin.ctx.busy}>Mark {next}</SubmitButton>
        </form>
      )}
      {canCancel && (
        <button
          className="outlineBtn"
          disabled={admin.ctx.busy}
          onClick={() => change("Cancelled")}
        >
          Cancel order
        </button>
      )}
      {order.payment === "Refund due" && (
        <button
          className="btn"
          disabled={admin.ctx.busy}
          onClick={() => change("Refund")}
        >
          Issue refund
        </button>
      )}
    </div>
  );
}

export const orderColumns = [
  "Order",
  "Customer",
  "Products",
  "Amount",
  "Payment",
  "Status",
  "Details",
];
export function orderRow(admin, o) {
  return (
    <tr key={o.id}>
      <td>
        <p className="font-semibold break-all">#{o.id}</p>
        {new Date(o.created).toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
          dateStyle: "medium",
        })}
      </td>
      <td>
        <strong>{o.user.name}</strong>
        <p>{o.user.email}</p>
        {o.address.phone}
      </td>
      <td>
        <div className="flex flex-wrap gap-2">
          {o.items.map((item) => (
            <div
              className="flex items-center gap-1"
              key={item.id}
              title={item.name + " " + item.size}
            >
              <Thumb src={item.image} />×{item.qty}
            </div>
          ))}
        </div>
      </td>
      <td className="font-bold">{money(o.total)}</td>
      <td>
        {o.method}
        <p>{o.payment}</p>
      </td>
      <td>
        <Badge status={o.status} />
      </td>
      <td>
        <button
          className="link"
          onClick={() => admin.show((a) => <Order admin={a} id={o.id} />)}
        >
          View order
        </button>
      </td>
    </tr>
  );
}

export function OrderList({ admin, initial = "", customer = "" }) {
  return (
    <Listing
      admin={admin}
      module="orders"
      initial={initial}
      customer={customer}
      headers={orderColumns}
      render={(o) => orderRow(admin, o)}
    />
  );
}
