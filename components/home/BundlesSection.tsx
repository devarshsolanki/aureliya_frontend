import { money } from "../../utils/format";
import { reveal } from "../../utils/reveal";
import { CartButton } from "../cart/CartButton";
export function BundlesSection({ ctx, products }) {
  const savings = products.reduce((best, { variants }) => {
    const { price, mrp } = variants[0];
    return Math.max(best, Math.floor(((mrp - price) * 100) / mrp));
  }, 0);
  const bundles = products.map((bundle) => (
    <article key={bundle.id} ref={reveal} className="box product-card">
      <span>
        Save {money(bundle.variants[0].mrp - bundle.variants[0].price)}
      </span>
      <h3>
        <a href={"/products/" + bundle.id}>{bundle.name}</a>
      </h3>
      <p>{bundle.description}</p>
      <strong>{money(bundle.variants[0].price)}</strong>{" "}
      <s>{money(bundle.variants[0].mrp)}</s>
      <CartButton ctx={ctx} product={bundle} className="btn w-full">
        Add Bundle to Cart
      </CartButton>
    </article>
  ));
  return (
    <section
      className="bg-surface-container-low border-y border-outline-variant py-12"
      id="special-combos"
    >
      <div className="max-w-7xl w-full mx-auto px-page-margin">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2
              ref={reveal}
              className="font-headline text-headline-lg text-primary-deep"
            >
              Special Offers &amp; Product Combos
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Buy More, Save More — curated Ayurvedic routine bundles.
            </p>
          </div>
          {savings > 0 && (
            <span className="rounded-full bg-surface-container-high px-3.5 py-1 font-label text-label-md text-primary-deep">
              Save up to {savings}%
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {bundles}
        </div>
      </div>
    </section>
  );
}
