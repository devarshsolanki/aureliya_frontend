import { reveal } from "../../utils/reveal";
export function CategoriesSection({ ctx }) {
  const categories = [
    ["hair", "Hair Care", "4"],
    ["skin", "Skin Care", "5"],
    ["face", "Face Care", "6"],
    ["body", "Body Care", "7"],
    ["oils", "Herbal Oils", "2"],
    ["ayurvedic", "Ayurvedic Products", "8"],
  ];
  return (
    <section className="bg-surface-container-low border-y border-outline-variant py-12">
      <div className="max-w-7xl w-full mx-auto px-page-margin">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-forest-green uppercase tracking-wide">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-sm"
              >
                eco
              </span>
              Curated Botanicals
            </span>
            <h2
              ref={reveal}
              className="font-headline text-headline-lg text-primary-deep mt-0.5"
            >
              Shop by Category
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Explore targeted herbal collections crafted for every need.
            </p>
          </div>
          <a
            className="font-label text-label-lg text-primary-deep hover:underline shrink-0"
            href="/shop"
          >
            Explore All
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(([id, label, image]) => (
            <a
              key={id}
              className="group rounded-md border border-outline-variant bg-surface overflow-hidden flex flex-col hover:border-primary transition-colors duration-state-change"
              href={"/shop?cat=" + id}
            >
              <div className="aspect-square bg-surface-container-high overflow-hidden">
                <img
                  alt={label}
                  className="w-full h-full object-cover"
                  src={"/image_" + image + ".webp"}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-title text-title-sm text-primary-deep">
                  {
                    ctx.store.categories.find((category) => category.id === id)
                      ?.name
                  }
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
