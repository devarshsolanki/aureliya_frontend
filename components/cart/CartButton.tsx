import { useEffect, useState } from "react";
import { LoadingSpinner } from "../ui/LoadingSpinner";
export function CartButton({
  ctx,
  product,
  variant = product.variants[0],
  quantity = 1,
  buy = false,
  onAdded = undefined,
  className = "btn",
  children,
}) {
  // A product can appear in several grids. Only the clicked instance shows feedback.
  const [saving, setSaving] = useState(false);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  async function handleClick() {
    setSaving(true);
    setAdded(false);
    try {
      if (await ctx.add(variant, quantity, buy)) {
        setAdded(!buy);
        onAdded?.();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <button
      type="button"
      className={className}
      data-product-id={product.id}
      disabled={
        !ctx.available(variant) || saving || ctx.pending.has(product.id)
      }
      aria-busy={saving}
      onClick={handleClick}
    >
      {saving ? (
        <LoadingSpinner />
      ) : added ? (
        <span role="img" aria-label="Added">
          &#10003;
        </span>
      ) : null}
      {children}
    </button>
  );
}
