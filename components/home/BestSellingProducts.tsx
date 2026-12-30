import { reveal } from "../../utils/reveal";
import { highlightedProducts } from "../../utils/products";
import { ProductGrid } from "../products/ProductGrid";
export function BestSellingProducts({ ctx }) {
  if (!ctx.store.products.length) return null;
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2
            ref={reveal}
            className="font-headline text-headline-lg text-primary-deep"
          >
            Best-Selling Products
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Our most-loved Ayurvedic essentials for daily hair and skin care.
          </p>
        </div>
        <a
          className="rounded-full border border-primary-deep px-5 py-2 font-label text-label-md text-primary-deep hover:bg-surface-container shrink-0"
          href="/shop"
        >
          View All
        </a>
      </div>
      <ProductGrid
        id="bestsellers-grid"
        ctx={ctx}
        products={highlightedProducts(ctx.store.products, "Bestseller")}
      />
    </section>
  );
}
