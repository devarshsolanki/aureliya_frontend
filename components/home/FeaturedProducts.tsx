import { reveal } from "../../utils/reveal";
import { highlightedProducts } from "../../utils/products";
import { ProductGrid } from "../products/ProductGrid";
export function FeaturedProducts({ ctx }) {
  if (!ctx.store.products.length) return null;
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2
            ref={reveal}
            className="font-headline text-headline-lg text-primary-deep"
          >
            Featured Products
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Botanical favourites for everyday care.
          </p>
        </div>
        <a
          className="font-label text-label-lg text-primary-deep hover:underline shrink-0"
          href="/shop?sort=featured"
        >
          Shop Featured
        </a>
      </div>
      <ProductGrid
        id="featured-grid"
        ctx={ctx}
        products={highlightedProducts(ctx.store.products, "Featured")}
      />
    </section>
  );
}
