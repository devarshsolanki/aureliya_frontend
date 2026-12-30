import { useState, useRef } from "react";
import { api } from "../services/api";
type Line = { id: string; qty: number };

export function useCart(user, toast) {
  const [cart, setCart] = useState<Line[]>([]);
  const latest = useRef<Line[]>([]);
  const writes = useRef(Promise.resolve());
  const locks = useRef(new Set<string>());
  const [pending, setPending] = useState(new Set<string>());

  function commit(lines: Line[]) {
    latest.current = lines;
    setCart(lines);
  }

  // POST /cart replaces every line. Build each write from the last successful save.
  function save(change: (lines: Line[]) => Line[]) {
    const write = writes.current.then(async () => {
      const lines = change(latest.current);
      if (user) await api("cart", lines);
      else localStorage.bag = JSON.stringify(lines);
      commit(lines);
    });
    writes.current = write.catch(() => {});
    return write;
  }

  async function add(
    productId: string,
    variant,
    amount: number,
    stock: number,
    buy = false,
  ) {
    if (locks.current.has(productId)) return false;
    locks.current.add(productId);
    setPending(new Set(locks.current));
    try {
      await save((lines) => {
        const line = lines.find((item) => item.id === variant.id);
        const qty = (line?.qty ?? 0) + amount;
        if (qty < 1 || qty > 99 || (amount > 0 && qty > stock))
          throw Error("Quantity exceeds available stock");
        return line
          ? lines.map((item) => (item === line ? { ...item, qty } : item))
          : [...lines, { id: variant.id, qty }];
      });
      if (!buy) toast(amount > 0 ? "Added to cart" : "Cart updated");
      return true;
    } catch (error) {
      toast(error.message || "Could not update your cart. Please retry.");
      return false;
    } finally {
      locks.current.delete(productId);
      setPending(new Set(locks.current));
    }
  }

  return { cart, commit, save, add, pending, latest, writes };
}
