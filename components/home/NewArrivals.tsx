import { reveal } from "../../utils/reveal";
import { highlightedProducts } from "../../utils/products";
import { ProductGrid } from "../products/ProductGrid";
export function NewArrivals({ ctx }) {
  if (!ctx.store.products.length) return null;
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-10">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2
            ref={reveal}
            className="font-headline text-headline-lg text-primary-deep"
          >
            New Arrivals
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Freshly formulated botanicals just added to the store.
          </p>
        </div>
        <a
          className="font-label text-label-lg text-primary-deep hover:underline shrink-0"
          href="/shop?sort=new"
        >
          View New
        </a>
      </div>
      <ProductGrid
        id="new-arrivals-grid"
        ctx={ctx}
        products={highlightedProducts(ctx.store.products, "New Arrival")}
      />
    </section>
  );
}
