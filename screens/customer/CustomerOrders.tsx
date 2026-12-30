import { useOrders } from "../../hooks/useOrders";
import { Skeleton } from "../../components/ui/SkeletonLoader";
import { OrderCard, OrderDetail } from "../../components/orders/OrderDetail";
export function CustomerOrders({ ctx, id }) {
  const { data, error, reload } = useOrders(id);
  if (error)
    return (
      <section className="box">
        <h1>{id ? "Order Details" : "My Orders"}</h1>
        <p role="alert">{error}</p>
        <div className="row">
          <button className="link" onClick={reload}>
            Retry
          </button>
          {id && (
            <a className="link" href="/orders">
              All orders
            </a>
          )}
        </div>
      </section>
    );
  if (!data)
    return (
      <div className="stack" aria-busy="true" aria-label="Loading orders">
        <Skeleton className="w-1/2 h-10" />
        <Skeleton className="h-56" />
        <Skeleton className="h-40" />
      </div>
    );
  if (id) return <OrderDetail order={data} ctx={ctx} reload={reload} />;
  return (
    <>
      <div className="row">
        <h1>My Orders</h1>
        <span className="text-label-lg">
          {data.length} {data.length === 1 ? "order" : "orders"}
        </span>
      </div>
      {data.length ? (
        data.map((order) => <OrderCard order={order} key={order.id} />)
      ) : (
        <section className="box text-center">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-3xl text-forest-green"
          >
            shopping_bag
          </span>
          <h2>No orders yet</h2>
          <p>Your purchases and delivery updates will appear here.</p>
          <a className="btn" href="/shop">
            Shop products
          </a>
        </section>
      )}
    </>
  );
}
