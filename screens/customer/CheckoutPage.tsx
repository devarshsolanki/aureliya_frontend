import { money } from "../../utils/format";
import { Skeleton } from "../../components/ui/SkeletonLoader";
import { SubmitButton, Fields } from "../../components/ui/FormControls";
import { CartDrawer } from "../../components/cart/CartDrawer";
import { useCheckout } from "../../hooks/useCheckout";
export function Checkout({ ctx, checkout }) {
  const {
    request,
    submit,
    applyCoupon,
    coupon,
    setCoupon,
    code,
    setCode,
    quote,
    setQuote,
    error,
    selected,
    setSelected,
  } = useCheckout(ctx);
  const {
    cart,
    busy,
    store: { user },
  } = ctx;
  if (!cart.length)
    return (
      <div className="wrap">
        <h1>Your cart is empty</h1>
        <a className="link" href="/shop">
          Continue Shopping
        </a>
      </div>
    );
  const lines = <CartDrawer ctx={ctx} checkout={checkout} />;
  return (
    <main className={"wrap " + (checkout ? "max-w-6xl" : "")}>
      {!checkout && <h1 className="mb-8">Your Shopping Cart</h1>}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {checkout ? (
          <form className="lg:col-span-7 stack gap-6" onSubmit={submit}>
            <div className="box">
              <h2>Contact &amp; Shipping Address</h2>
              {user.addresses.length > 0 && (
                <select
                  aria-label="Saved addresses"
                  className="field"
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                >
                  <option value="">New address</option>
                  {user.addresses.map((x, i) => (
                    <option key={i} value={i}>
                      {i === 0 ? "Default - " : ""}
                      {x.street}, {x.city}
                    </option>
                  ))}
                </select>
              )}
              <div className="grid sm:grid-cols-2 gap-4" key={selected}>
                <Fields
                  names="name phone"
                  data={user.addresses[selected] || user}
                />
                <label className="sm:col-span-2">
                  Email Address
                  <input className="field" readOnly value={user.email} />
                </label>
                <Fields
                  names="street city state pin"
                  data={user.addresses[selected]}
                />
              </div>
            </div>
            <div className="box">
              <h2>Payment Method</h2>
              {[
                [
                  "upi",
                  "UPI (GPay, PhonePe, Paytm)",
                  "Instant confirmation with zero surcharge",
                ],
                ["card", "Credit / Debit Card", "Visa, Mastercard, RuPay"],
                ["COD", "Cash on Delivery", "Pay at your doorstep"],
              ].map(([k, t, d]) => (
                <label
                  key={k}
                  className="flex items-center gap-4 p-4 border border-outline-variant rounded bg-surface has-[:checked]:border-primary"
                >
                  <input
                    type="radio"
                    name="method"
                    value={k}
                    defaultChecked={k === "upi"}
                  />
                  <span className="material-symbols-outlined">
                    {k === "COD"
                      ? "payments"
                      : k === "upi"
                        ? "qr_code_2"
                        : "credit_card"}
                  </span>
                  <span>
                    {t}
                    <br />
                    <small>{d}</small>
                  </span>
                </label>
              ))}
            </div>
            <SubmitButton
              disabled={!quote || !request || ctx.pending.size > 0}
              busy={busy}
            >
              Place Order — {quote && money(quote.total)}
            </SubmitButton>
          </form>
        ) : (
          <div className="stack lg:col-span-8">{lines}</div>
        )}
        <aside
          className={"box " + (checkout ? "lg:col-span-5" : "lg:col-span-4")}
        >
          <h2>Order Summary {checkout && "(" + cart.length + " Items)"}</h2>
          {checkout ? (
            lines
          ) : (
            <form className="flex items-end gap-2" onSubmit={applyCoupon}>
              <label>
                Coupon Code
                <input
                  className="field"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </label>
              <SubmitButton className="outlineBtn py-2" busy={busy}>
                Apply
              </SubmitButton>
            </form>
          )}
          {coupon && (
            <button
              className="link"
              onClick={() => {
                sessionStorage.removeItem("coupon");
                setCode("");
                setCoupon("");
                setQuote(null);
              }}
            >
              Remove {coupon}
            </button>
          )}
          {error ? (
            <p className="text-error">
              {error}{" "}
              <a className="link" href="/cart">
                Edit cart
              </a>
            </p>
          ) : quote ? (
            <>
              <div className="row">
                Subtotal
                <span>
                  {money(quote.total + quote.discount - quote.shipping)}
                </span>
              </div>
              <div className="row">
                Discount<span>−{money(quote.discount)}</span>
              </div>
              <div className="row">
                Shipping
                <span>{quote.shipping ? money(quote.shipping) : "Free"}</span>
              </div>
              <div className="row border-t pt-4">
                <strong>Total Payable</strong>
                <strong>{money(quote.total)}</strong>
              </div>
            </>
          ) : (
            <div role="status" aria-label="Calculating total" className="stack">
              {[0, 1, 2, 3].map((row) => (
                <Skeleton key={row} className="h-6 w-full" />
              ))}
            </div>
          )}
          {!checkout && (
            <div className="stack text-center">
              {quote && !ctx.pending.size && (
                <a href="/checkout" className="btn">
                  Proceed to Checkout →
                </a>
              )}
              <a href="/shop">Continue Shopping</a>
              <small>Secure Ayurvedic Checkout</small>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
