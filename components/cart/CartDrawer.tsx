import { money, imageSrc } from "../../utils/format";
// The cart route and checkout summary share the same line items.
export function CartDrawer({ ctx, checkout }) {
  const { cart, lookup, run, save } = ctx;
  return cart.map(({ id, qty }) => {
    const v = lookup[id];
    return (
      <div
        className={
          checkout
            ? "summary-line flex gap-3 items-center"
            : "cart-line box flex items-center gap-4 !space-y-0 flex-wrap"
        }
        key={id}
      >
        {v && (
          <img
            className={
              checkout
                ? "w-14 h-14 rounded object-cover"
                : "w-24 h-24 object-cover rounded"
            }
            src={imageSrc(v.p.images[0])}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="flex-1">
          <a
            className="font-semibold"
            href={v ? "/products/" + v.p.id : "/shop"}
          >
            {v?.p.name || "Unavailable"}
          </a>
          <p>
            {checkout ? "Qty: " + qty + " • " : ""}
            {v?.size}
          </p>
          {!checkout && <p>{v && money(v.price)}</p>}
        </div>
        {!checkout && (
          <div className="outlineBtn py-1 px-3">
            <button
              disabled={!v || qty === 1 || ctx.pending.has(v.p.id)}
              onClick={() => ctx.add(v, -1)}
            >
              −
            </button>
            {qty}
            <button
              disabled={
                !v || ctx.pending.has(v.p.id) || qty >= ctx.available(v)
              }
              onClick={() => ctx.add(v, 1)}
            >
              +
            </button>
          </div>
        )}
        <strong>{v && money(v.price * qty)}</strong>
        {!checkout && (
          <button
            className="material-symbols-outlined"
            aria-label="Remove"
            onClick={() =>
              run(() => save((lines) => lines.filter((x) => x.id !== id)))
            }
          >
            delete
          </button>
        )}
      </div>
    );
  });
}
