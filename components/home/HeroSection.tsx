import { useEffect, useState, useRef } from "react";
import { imageSrc } from "../../utils/format";
export function HeroSection({ store, hasBundles }) {
  const [slide, setSlide] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = carousel.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number;
    function schedule() {
      window.clearInterval(timer);
      if (
        !motion.matches &&
        visible &&
        !document.hidden &&
        !element.matches(":focus-within")
      ) {
        timer = window.setInterval(() => setSlide((n) => (n + 1) % 3), 6500);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(element);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    element.addEventListener("focusin", schedule);
    element.addEventListener("focusout", schedule);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      element.removeEventListener("focusin", schedule);
      element.removeEventListener("focusout", schedule);
    };
  }, []);
  return (
    <section
      aria-label="Promotional Product Posters"
      className="relative bg-surface-container-low border-b border-outline-variant overflow-hidden"
    >
      <div ref={carousel} className="relative grid w-full" id="hero-carousel">
        <div
          className="hero-slide relative w-full min-h-[460px] lg:min-h-[520px] flex items-center"
          inert={slide !== 0}
          aria-hidden={slide !== 0}
        >
          <img
            alt="AURELIYA Botanics Signature Botanical Collection"
            className="absolute inset-0 w-full h-full object-cover"
            src={imageSrc(store.banners[0]?.image)}
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/20"></div>
          <div className="relative z-10 max-w-7xl mx-auto w-full px-14 lg:px-16 py-12">
            <div className="max-w-xl flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-container-high px-3.5 py-1 font-label text-label-md text-primary-deep">
                {store.banners[0]?.tag}
              </span>
              <h1 className="font-display text-display-lg text-primary-deep text-balance">
                {store.banners[0]?.title}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {store.banners[0]?.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-on-primary font-label text-label-lg hover:bg-forest-green transition-colors duration-state-change"
                  href="/#all-products"
                >
                  Shop Now{" "}
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md"
                  >
                    arrow_forward
                  </span>
                </a>
                {hasBundles && (
                  <a
                    className="inline-flex items-center gap-2 rounded-full border border-primary-deep bg-surface px-6 py-3 text-primary-deep font-label text-label-lg hover:bg-surface-container transition-colors"
                    href="/#special-combos"
                  >
                    Explore Combos
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-3 text-primary-deep">
                <span className="inline-flex items-center gap-1.5 font-label text-label-md">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-forest-green"
                  >
                    eco
                  </span>
                  100% Pure
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-label-md">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-forest-green"
                  >
                    spa
                  </span>
                  Ayurvedic Care
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-label-md">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-forest-green"
                  >
                    favorite
                  </span>
                  Cruelty Free
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hero-slide relative w-full min-h-[460px] lg:min-h-[520px] flex items-center"
          inert={slide !== 1}
          aria-hidden={slide !== 1}
        >
          <img
            alt="AURELIYA Botanics Herbal Hair Growth Oils"
            className="absolute inset-0 w-full h-full object-cover"
            src={imageSrc(store.banners[1]?.image)}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-primary/75"></div>
          <div className="relative z-10 max-w-7xl mx-auto w-full px-page-margin py-12">
            <div className="max-w-xl flex flex-col gap-4 text-on-primary">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-container-high px-3.5 py-1 font-label text-label-md text-primary-deep">
                {store.banners[1]?.tag}
              </span>
              <h2 className="font-display text-display-lg text-on-primary text-balance">
                {store.banners[1]?.title}
              </h2>
              <p className="font-body text-body-lg text-on-primary text-pretty">
                {store.banners[1]?.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-forest-green px-7 py-3 text-on-forest-green font-label text-label-lg hover:bg-surface hover:text-primary-deep transition-colors"
                  href="/shop?cat=hair"
                >
                  Shop Hair Care{" "}
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hero-slide relative w-full min-h-[460px] lg:min-h-[520px] flex items-center"
          inert={slide !== 2}
          aria-hidden={slide !== 2}
        >
          <img
            alt="Kumkumadi Saffron Serum and Ubtan Mask"
            className="absolute inset-0 w-full h-full object-cover"
            src={imageSrc(store.banners[2]?.image)}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-primary/75"></div>
          <div className="relative z-10 max-w-7xl mx-auto w-full px-page-margin py-12">
            <div className="max-w-xl flex flex-col gap-4 text-on-primary">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-container-high px-3.5 py-1 font-label text-label-md text-primary-deep">
                {store.banners[2]?.tag}
              </span>
              <h2 className="font-display text-display-lg text-on-primary text-balance">
                {store.banners[2]?.title}
              </h2>
              <p className="font-body text-body-lg text-on-primary text-pretty">
                {store.banners[2]?.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-forest-green px-7 py-3 text-on-forest-green font-label text-label-lg hover:bg-surface hover:text-primary-deep transition-colors"
                  href="/shop?cat=skin"
                >
                  Shop Skin Care{" "}
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <button
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-surface/90 text-primary-deep flex items-center justify-center border border-outline-variant hover:bg-surface"
          onClick={() => setSlide((slide + 2) % 3)}
          type="button"
        >
          <span aria-hidden="true" className="material-symbols-outlined">
            chevron_left
          </span>
        </button>
        <button
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-surface/90 text-primary-deep flex items-center justify-center border border-outline-variant hover:bg-surface"
          onClick={() => setSlide((slide + 1) % 3)}
          type="button"
        >
          <span aria-hidden="true" className="material-symbols-outlined">
            chevron_right
          </span>
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          <button
            aria-label="Slide 1"
            className={
              "hero-dot h-2.5 rounded-full transition-colors " +
              (slide === 0 ? "w-7 bg-primary" : "w-2.5 bg-surface/70")
            }
            onClick={() => setSlide(0)}
            type="button"
          ></button>
          <button
            aria-label="Slide 2"
            className={
              "hero-dot h-2.5 rounded-full transition-colors " +
              (slide === 1 ? "w-7 bg-primary" : "w-2.5 bg-surface/70")
            }
            onClick={() => setSlide(1)}
            type="button"
          ></button>
          <button
            aria-label="Slide 3"
            className={
              "hero-dot h-2.5 rounded-full transition-colors " +
              (slide === 2 ? "w-7 bg-primary" : "w-2.5 bg-surface/70")
            }
            onClick={() => setSlide(2)}
            type="button"
          ></button>
        </div>
      </div>
    </section>
  );
}
