import { activeLink, Navbar } from "../components/navigation/Navbar";
import { Footer } from "../components/navigation/Footer";

export function CustomerLayout({
  children,
  store,
  cart,
  path,
  category,
  hash,
}) {
  const secureCheckout = path === "checkout" && store.user;
  return (
    <>
      <Navbar
        active={activeLink(path, category, hash)}
        count={cart.reduce((total, item) => total + item.qty, 0)}
        offer={store.offer}
        profile={store.user?.name || store.user?.email}
      />
      {secureCheckout && (
        <div className="row max-w-6xl mx-auto px-page-margin py-4">
          <a href="/cart">&larr; Back to Cart</a>
          <span>&#128274; Secure Checkout</span>
        </div>
      )}
      <div className="store-page" key={path}>
        {children}
      </div>
      {!secureCheckout &&
        (["cart", "products"].includes(path) ? (
          <footer className="bg-surface-container px-page-margin py-6 row">
            <a href="/">
              <img
                className="w-10 mix-blend-multiply"
                src="/logo.png"
                alt="Aureliya"
              />
            </a>
            {path === "cart" ? (
              <span>100% Secure Ayurvedic Checkout</span>
            ) : (
              <div className="row">
                <a href="/shop">Shop All</a>
                <a href="/cart">Cart</a>
                <a href="/account">My Account</a>
              </div>
            )}
          </footer>
        ) : (
          <Footer store={store} />
        ))}
    </>
  );
}
