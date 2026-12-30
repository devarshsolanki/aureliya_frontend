import { money, imageSrc } from "../../utils/format";
import { reveal } from "../../utils/reveal";
import { CartButton } from "../cart/CartButton";
import { rating } from "../../utils/products";
export function ProductCard({ product, ctx, shop = false }) {
  const averageRating = rating(product);
  const variant = product.variants[0],
    url = "/products/" + product.id;
  return (
    <article
      ref={reveal}
      className="product-card h-full rounded-md border border-outline-variant bg-surface-container-low overflow-hidden flex flex-col"
    >
      <div className="relative bg-surface-container-high aspect-square overflow-hidden">
        <a href={url}>
          <img
            src={imageSrc(product.images[0])}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </a>
        {!shop && product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-surface-container-high px-3 py-1 text-label-md">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <span className="text-label-md text-forest-green">
          {product.categories.find((c) => c.id !== "ayurvedic")?.name ||
            product.categories[0]?.name}
        </span>
        <a href={url} className="hover:underline">
          <h3 className="text-title-sm">{product.name}</h3>
        </a>
        <p className="text-body-sm line-clamp-2">
          {product.description} • {variant.size}
        </p>
        <span className="text-body-sm">
          {averageRating
            ? "★ " +
              averageRating.toFixed(1) +
              " (" +
              product.reviews.length +
              ")"
            : "No reviews yet"}
        </span>
        <div className="mt-auto pt-2">
          <strong>{money(variant.price)}</strong>{" "}
          {variant.mrp > variant.price && (
            <>
              <s>{money(variant.mrp)}</s>{" "}
              <span className="text-forest-green text-label-md">
                {Math.round(100 - (variant.price * 100) / variant.mrp)}% off
              </span>
            </>
          )}
        </div>
      </div>
      <div className="p-4 pt-0 flex gap-2">
        <CartButton ctx={ctx} product={product} className="btn flex-1 px-2">
          {ctx.available(variant) ? "Add to Cart" : "Out of stock"}
        </CartButton>
        {!shop && (
          <button
            className="outlineBtn px-3"
            aria-label="Quick view"
            onClick={() => ctx.quick(product)}
          >
            <span className="material-symbols-outlined">visibility</span>
          </button>
        )}
      </div>
    </article>
  );
}
