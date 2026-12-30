import { useState } from "react";
import { money, imageSrc } from "../../utils/format";
import { postReview } from "../../services/customer";
import { values } from "../../utils/forms";
import { SubmitButton } from "../../components/ui/FormControls";
import { CartButton } from "../../components/cart/CartButton";
import { rating } from "../../utils/products";
export function ProductPage({ ctx, product }) {
  const [img, setImage] = useState(0),
    [size, setSize] = useState(0),
    [qty, setQuantity] = useState(1),
    [tab, setTab] = useState("benefits");
  if (!product)
    return (
      <div className="wrap">
        Product unavailable. <a href="/shop">Shop all</a>
      </div>
    );
  const variant = product.variants[size],
    stock = ctx.available(variant);
  return (
    <div className="wrap">
      <p className="mb-7">
        <a href="/">Home</a> / <a href="/shop">{product.categories[0]?.name}</a>{" "}
        / {product.name}
      </p>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="stack">
          <img
            src={imageSrc(product.images[img])}
            className="aspect-square object-cover rounded-md"
            alt={product.name}
            decoding="async"
          />
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((url, i) => (
              <button key={i} onClick={() => setImage(i)}>
                <img
                  className={
                    "rounded aspect-square object-cover " +
                    (i === img ? "ring-2 ring-primary" : "")
                  }
                  src={imageSrc(url)}
                  alt={"View " + (i + 1)}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="stack gap-5">
          <div className="row">
            <span className="rounded-full bg-natural-beige px-4 py-1">
              {product.badge || variant.size}
            </span>
            {stock ? "✓ In Stock (" + stock + " units ready)" : "Out of stock"}
          </div>
          <h1>{product.name}</h1>
          <p>
            {rating(product) ? "★ " + rating(product).toFixed(1) + " · " : ""}
            {product.reviews.length} Verified Reviews
          </p>
          <div className="flex items-center gap-3">
            <h2 className="text-headline-md">{money(variant.price)}</h2>
            {variant.mrp > variant.price && (
              <>
                <s>{money(variant.mrp)}</s>
                <span>Save {money(variant.mrp - variant.price)}</span>
              </>
            )}
          </div>
          <p className="border-y border-outline-variant py-4">
            {product.description} • {variant.size}
          </p>
          {product.variants.length > 1 && (
            <select
              className="field"
              aria-label="Size"
              value={size}
              onChange={(e) => {
                setSize(+e.target.value);
                setQuantity(1);
              }}
            >
              {product.variants.map((x, i) => (
                <option key={x.id} value={i}>
                  {x.size}
                </option>
              ))}
            </select>
          )}
          <div className="row product-actions">
            <div className="outlineBtn">
              <button onClick={() => setQuantity(Math.max(1, qty - 1))}>
                −
              </button>
              {qty}
              <button
                onClick={() => setQuantity(Math.min(qty + 1, stock || 1, 99))}
              >
                +
              </button>
            </div>
            <CartButton
              key={variant.id}
              ctx={ctx}
              product={product}
              variant={variant}
              quantity={qty}
              className="btn flex-1"
            >
              Add to Cart
            </CartButton>
            <CartButton
              key={"buy-" + variant.id}
              ctx={ctx}
              product={product}
              variant={variant}
              quantity={qty}
              buy
              className="outlineBtn"
            >
              Buy Now
            </CartButton>
          </div>
          <div className="box">
            <div className="row border-b pb-3">
              {Object.entries({
                benefits: "Key Benefits",
                ingredients: "Key Ingredients",
                usage: "How to Use",
              }).map(([k, t]) => (
                <button
                  className={tab === k ? "font-bold underline" : ""}
                  key={k}
                  onClick={() => setTab(k)}
                >
                  {t}
                </button>
              ))}
            </div>
            <p key={tab} className="panel-enter whitespace-pre-line">
              {product[tab] || product.description}
            </p>
          </div>
          {product.reviews.map((r, i) => (
            <p key={i}>
              {r.stars} ★ {r.body} — {r.user.name}
            </p>
          ))}
          {ctx.store.user && (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                const d = values(e);
                ctx.run(async () => {
                  await postReview({
                    ...d,
                    stars: Number(d.stars),
                    productId: product.id,
                  });
                  ctx.toast("Review submitted for approval");
                });
              }}
            >
              <label>
                Verified purchase review
                <input name="body" className="field" required maxLength={120} />
              </label>
              <select name="stars" aria-label="Rating" className="field">
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} stars
                  </option>
                ))}
              </select>
              <SubmitButton className="outlineBtn" busy={ctx.busy}>
                Submit review
              </SubmitButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
