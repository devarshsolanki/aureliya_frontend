import { useState,memo } from "react";

const links = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/shop?cat=hair", "Hair Care"],
  ["/shop?cat=skin", "Skin Care"],
  ["/shop?cat=body", "Body & Wellness"],
  ["/#our-story", "Our Story"],
  ["/#footer-contact", "Contact"],
  ["/orders", "Orders"],
];

export function activeLink(path: string, category: string, hash: string) {
  switch (path) {
    case "":
      return hash === "our-story" || hash === "footer-contact"
        ? "/#" + hash
        : "/";
    case "shop":
      return (
        links.find(([href]) => href === "/shop?cat=" + category)?.[0] ?? "/shop"
      );
    case "products":
      return "/shop";
    case "about":
      return "/#our-story";
    case "contact":
      return "/#footer-contact";
    case "login":
      return "/account";
    case "checkout":
      return "/cart";
    case "order-success":
      return "/orders";
    default:
      return "/" + path;
  }
}

export const Navbar = memo(function Navbar({
  count,
  offer,
  profile,
  active,
}: {
  count: number;
  offer?: { code: string; percent: number };
  profile?: string;
  active: string;
}) {
  const [expanded, setExpanded] = useState(true);
  return (
    <>
      <div className="promotion bg-primary-deep text-on-primary-deep py-2 px-page-margin text-center">
        <p className="font-label text-label-md flex items-center justify-center gap-x-4 gap-y-1 flex-wrap">
          <span>Free Shipping on Orders of ₹499+</span>
          <span aria-hidden="true">|</span>
          <span>Pure Ayurvedic Care</span>
          {offer && <span aria-hidden="true">|</span>}
          {offer && (
            <span>
              Use Code {offer.code} for {offer.percent}% Off
            </span>
          )}
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-2 sm:px-page-margin py-1 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 lg:gap-6">
          <a className="flex items-center gap-2.5 shrink-0" href="/">
            <img
              alt="AURELIYA Botanics"
              className="h-[60px] w-[120px] mix-blend-multiply object-contain "
              src="/logo.png"
            />
          </a>
          <nav
            id="primary-links"
            data-expanded={expanded}
            aria-label="Primary"
            className="order-last w-full lg:order-none lg:w-auto"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-2 min-[360px]:gap-x-4 gap-y-1 text-[13px] min-[360px]:text-sm sm:text-label-lg lg:gap-5 xl:gap-7">
              {links.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  aria-current={active === href ? "page" : undefined}
                  className={
                    "font-label border-b-2 py-1 hover:text-primary-deep transition-colors duration-state-change " +
                    (active === href
                      ? "border-transparent text-primary"
                      : "border-transparent text-on-surface-variant")
                  }
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-controls="primary-links"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-primary-deep hover:bg-surface-container"
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                {expanded ? "expand_less" : "menu"}
              </span>
            </button>
            <a
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary-deep hover:bg-surface-container transition-colors duration-state-change"
              href="/shop"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-lg"
              >
                search
              </span>
            </a>
            <a
              aria-label="My account"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant aria-[current=page]:border-primary aria-[current=page]:bg-surface-container bg-surface text-primary-deep hover:bg-surface-container transition-colors duration-state-change"
              href="/account"
              title={profile ? "My account - " + profile : "Sign in"}
              aria-current={active === "/account" ? "page" : undefined}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-lg"
              >
                {profile ? "account_circle" : "person"}
              </span>
            </a>
            <a
              aria-label="Shopping Cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant aria-[current=page]:border-primary aria-[current=page]:bg-surface-container bg-surface text-primary-deep hover:bg-surface-container transition-colors duration-state-change"
              href="/cart"
              aria-current={active === "/cart" ? "page" : undefined}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-lg"
              >
                shopping_bag
              </span>
              <span
                className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-green px-1.5 text-on-forest-green font-label text-label-md tabular-nums"
                key={count}
                id="header-cart-count"
              >
                {count}
              </span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
});

