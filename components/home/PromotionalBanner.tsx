import { imageSrc } from "../../utils/format";
import { reveal } from "../../utils/reveal";
export function PromotionalBanner({ ctx }) {
  const seasonal = ctx.store.products.find(
    (product) => product.badge === "Seasonal",
  );
  if (!seasonal) return null;
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-10">
      <div
        ref={reveal}
        className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container-high grid grid-cols-1 lg:grid-cols-12 items-center"
      >
        <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col gap-4">
          <span className="inline-flex w-fit rounded-full bg-surface px-3.5 py-1 font-label text-label-md text-primary-deep">
            Limited-Time Seasonal Offer
          </span>
          <h2
            ref={reveal}
            className="font-headline text-headline-lg text-primary-deep text-balance"
          >
            {seasonal?.name} — Flat{" "}
            {Math.round(
              100 -
                (seasonal?.variants[0].price * 100) / seasonal?.variants[0].mrp,
            )}
            % Off
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {seasonal?.description}
          </p>
          <div className="pt-1">
            <a
              className="inline-flex items-center gap-2 rounded-full bg-forest-green px-7 py-3 text-on-forest-green font-label text-label-lg hover:bg-primary transition-colors"
              href={"/products/" + seasonal?.id}
            >
              Shop Combo Offer
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 h-full">
          <img
            alt="Seasonal Ayurvedic Combo Offer"
            className="w-full h-full min-h-[260px] object-cover"
            src={imageSrc(seasonal?.images[0])}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
