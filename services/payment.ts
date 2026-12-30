import { api } from "./api";
export async function pay(o, user, method) {
  if (!(window as any).Razorpay)
    await new Promise<void>((ok, no) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => ok();
      script.onerror = () => no(Error("Payment unavailable. Check My Orders."));
      document.head.appendChild(script);
    });
  return new Promise((ok, no) =>
    new (window as any).Razorpay({
      name: "Aureliya Botanics",
      key: o.key,
      order_id: o.gateway,
      amount: o.total,
      currency: "INR",
      prefill: {
        name: o.address.name,
        email: user.email,
        contact: o.address.phone,
        method,
      },
      handler: (d) => api("verify-payment", d).then(ok, no),
      modal: {
        ondismiss: () =>
          no(
            Error(
              "Payment interrupted. Cancel the pending order in My Orders or wait 30 minutes before retrying.",
            ),
          ),
      },
    }).open(),
  );
}
