export function InformationPage({ path, store }) {
  const [title, copy] = {
    shipping: [
      "Shipping & Delivery",
      "We ship within India. Shipping is free from ₹499 after discounts and ₹60 below. Track dispatch and courier details in My Orders.",
    ],
    returns: [
      "Returns & Refunds",
      "Cancel from My Orders before dispatch. For damaged, incorrect or unwanted products, contact us with the order number and condition before sending anything back. We review requests individually and communicate eligibility and refund timing by email. This does not limit statutory rights.",
    ],
    privacy: [
      "Privacy & Terms",
      "We use contact details, addresses, order records and an essential sign-in cookie to fulfil purchases and provide support. Guest carts stay in your browser. Online payments are processed by Razorpay. We never collect card numbers. Newsletter signup is optional. Contact us to unsubscribe or request access, correction or deletion. Prices are in INR inclusive of applicable taxes. Check ingredient labels before use.",
    ],
    about: [
      "Our Story",
      "Aureliya Botanics brings traditional botanical ingredients into daily hair and skin care.",
    ],
    contact: ["Contact Us", "For order help, include your order ID."],
  }[path] || ["Page not found", "Please return to the shop."];
  return (
    <main className="wrap max-w-3xl stack">
      <h1>{title}</h1>
      <p>{copy}</p>
      <a href={"mailto:" + store.email}>{store.email}</a>
      <a href={"tel:" + store.phone}>{store.phone}</a>
      <a className="link" href="/shop">
        Shop All Products
      </a>
    </main>
  );
}
