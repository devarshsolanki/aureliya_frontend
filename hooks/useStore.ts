import { useEffect, useState, useRef, useMemo } from "react";
import { useRouter } from "next/router";
import { api } from "../services/api";
import { useCart } from "./useCart";
import { restoreCart, loadSession } from "../services/session";
export function useStore() {
  const router = useRouter(),
    route = router.asPath.split(/[?#]/, 1)[0].split("/").slice(1),
    path = route[0] || "",
    slug = route[1],
    params = new URLSearchParams(
      router.asPath.split("?")[1]?.split("#")[0] || "",
    );
  const [store, setStore] = useState<any>(),
    {
      cart,
      commit,
      save,
      add: addItem,
      pending,
      latest,
      writes,
    } = useCart(store?.user, toast),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [quickProduct, setQuickProduct] = useState<any>(),
    timer = useRef<any>(null),
    lock = useRef(false);
  function toast(m) {
    setMessage(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 5500);
  }
  // Checkout and session changes must wait for outstanding cart writes.
  async function run(fn) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setMessage("");
    try {
      await writes.current;
      await fn();
    } catch (e) {
      toast(e.message);
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }
  async function loadStore() {
    const data = await api("store");
    commit(await restoreCart(data.user));
    setStore(data);
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
  }
  async function refreshSession() {
    const user = await loadSession();
    commit(await restoreCart(user));
    setStore((current) => ({ ...current, user }));
    return user;
  }
  useEffect(() => {
    run(loadStore);
    return () => clearTimeout(timer.current);
  }, []);

  const lookup = useMemo(() => {
    const lookup = Object.create(null);
    for (const product of store?.products ?? [])
      for (const v of product.variants) lookup[v.id] = { ...v, p: product };
    return lookup;
  }, [store?.products]);
  const retry = () => run(loadStore);
  if (!store) return { ctx: null, message, retry, router };
  const available = (v) =>
    Math.min(v.stock, ...v.parts.map((i) => lookup[i]?.stock || 0));
  async function add(v, n, buy = false) {
    const success = await addItem(lookup[v.id].p.id, v, n, available(v), buy);
    if (success && buy) await router.push("/checkout");
    return success;
  }
  const ctx = {
    store,
    params,
    path,
    slug,
    run,
    toast,
    add,
    quick(product) {
      setMessage("");
      setQuickProduct(product);
    },
    cart,
    pending,
    latest,
    save,
    lookup,
    available,
    busy,
    refreshSession,
    refreshStore: loadStore,
  };
  return { ctx, message, retry, quickProduct, setQuickProduct, router };
}
