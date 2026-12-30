export function Footer({ store }) {
  return (
    <footer
      className="bg-surface-container border-t border-outline-variant mt-auto"
      id="footer-contact"
    >
      <div className="max-w-7xl mx-auto px-page-margin py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-3">
          <img
            alt="AURELIYA Botanics"
            className="h-[100px] w-auto object-contain object-left mix-blend-multiply"
            src="/logo.png"
          />
          <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
            Authentic Ayurvedic hair, skin, and wellness formulations crafted
            with traceable Indian botanicals.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-sm text-primary-deep mb-1">
            Shop Categories
          </h3>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/shop"
          >
            All Products
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/shop?cat=hair"
          >
            Hair Care
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/shop?cat=skin"
          >
            Skin &amp; Face Care
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/shop?cat=masks"
          >
            Ubtan &amp; Masks
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-sm text-primary-deep mb-1">
            Policies &amp; Support
          </h3>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/cart"
          >
            Shopping Cart
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/shipping"
          >
            Shipping &amp; Delivery
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/returns"
          >
            Return &amp; Refund Policy
          </a>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/privacy"
          >
            Privacy &amp; Terms
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-sm text-primary-deep mb-1">
            Contact &amp; Account
          </h3>
          <a
            className="font-body text-body-sm text-on-surface-variant hover:text-primary-deep"
            href="/about"
          >
            About
          </a>
          <a href={"mailto:" + store.email}>{store.email}</a>
          <a href={"tel:" + store.phone}>{store.phone}</a>
          <a
            className="font-body text-body-sm text-primary-deep font-medium hover:underline"
            href="/account"
          >
            My Account
          </a>
          <div className="flex items-center gap-2 pt-2 text-on-surface-variant">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-title-md"
            >
              qr_code_2
            </span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-title-md"
            >
              credit_card
            </span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-title-md"
            >
              payments
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-outline-variant py-4 px-page-margin text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          © 2026 AURELIYA Botanics Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
