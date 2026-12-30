import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { api } from "../services/api";
import { values } from "../utils/forms";
import { pay } from "../services/payment";
export function useCheckout(ctx) {
  const router = useRouter(),
    { cart, save, store, run, toast } = ctx,
    user = store.user;
  const [code, setCode] = useState(""),
    [coupon, setCoupon] = useState(""),
    [quote, setQuote] = useState<any>(),
    [error, setError] = useState(""),
    [selected, setSelected] = useState(user?.addresses.length ? "0" : ""),
    [request, setRequest] = useState(""),
    [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const saved = sessionStorage.coupon || "";
    setCode(saved);
    setCoupon(saved);
    setRequest(crypto.randomUUID());
    setHydrated(true);
  }, []);
  useEffect(() => {
    let live = true;
    setQuote(null);
    setError("");
    if (hydrated && cart.length)
      api("quote", { cart, coupon })
        .then((x) => {
          if (live) setQuote(x);
        })
        .catch((e) => {
          if (live) setError(e.message);
        });
    return () => {
      live = false;
    };
  }, [cart, coupon, hydrated]);
  function submit(e) {
    e.preventDefault();
    const { method, ...address } = values(e);
    run(async () => {
      const order = await api("orders", {
        cart,
        coupon,
        address,
        method: method === "COD" ? "COD" : "Razorpay",
        request,
        total: quote.total,
      });
      if (order.gateway) await pay(order, user, method);
      await save(() => []);
      sessionStorage.removeItem("coupon");
      await router.push("/order-success?id=" + order.id);
    });
  }
  const applyCoupon = (e) => {
    e.preventDefault();
    run(async () => {
      const next = code.trim().toUpperCase();
      const result = await api("quote", { cart, coupon: next });
      sessionStorage.coupon = next;
      setCoupon(next);
      setQuote(result);
      toast(next ? "Coupon applied" : "Discount removed");
    });
  };
  return {
    request,
    submit,
    applyCoupon,
    coupon,
    setCoupon,
    code,
    setCode,
    quote,
    setQuote,
    error,
    selected,
    setSelected,
  };
}
