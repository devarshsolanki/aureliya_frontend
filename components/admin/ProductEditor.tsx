import { useState } from "react";
import { imageSrc } from "../../utils/format";
import { SubmitButton } from "../ui/FormControls";
import { uploadImage } from "../../services/upload";
const blank = { size: "", price: 0, mrp: 0, stock: 0, parts: [] };
export function Editor({ product, store, save, lookup, saving }) {
  const [variants, setVariants] = useState(product?.variants || [blank]),
    [images, setImages] = useState(product?.images || []),
    [note, setNote] = useState(""),
    [busy, setBusy] = useState(false);
  async function upload(e) {
    const f = e.target.files[0];
    if (!f) return;
    setBusy(true);
    setNote("");
    try {
      const url = await uploadImage(f);
      setImages((list) => [...list, url]);
    } catch (e) {
      setNote(e.message);
    } finally {
      e.target.value = "";
      setBusy(false);
    }
  }
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        if (!images.length) return setNote("Upload at least one image.");
        if (!d.has("categories"))
          return setNote("Select at least one category.");
        if (variants.some((v) => v.price > v.mrp))
          return setNote("Selling price cannot exceed MRP.");
        save("products", {
          ...Object.fromEntries(d),
          id: product?.id,
          active: d.has("active"),
          images,
          variants: variants.map((v) => ({
            ...v,
            originalStock: product?.variants.find((item) => item.id === v.id)
              ?.stock,
          })),
          categories: d.getAll("categories"),
        });
      }}
    >
      <h2>{product ? "Edit Product" : "Add New Herbal Product"}</h2>
      <label>
        Product Name
        <input
          className="field"
          name="name"
          required
          defaultValue={product?.name}
        />
      </label>
      <label>
        <input
          type="checkbox"
          name="active"
          defaultChecked={product?.active ?? true}
        />{" "}
        Visible in shop
      </label>
      <h3>Categories</h3>
      <div className="flex flex-wrap gap-4">
        {store.categories.map((c) => (
          <label key={c.id}>
            <input
              name="categories"
              type="checkbox"
              defaultChecked={product?.categories.some((x) => x.id === c.id)}
              value={c.id}
            />{" "}
            {c.name}
          </label>
        ))}
      </div>
      {["description", "benefits", "ingredients", "usage", "badge"].map((k) => (
        <label key={k} className="capitalize">
          {k}
          <textarea
            className="field"
            name={k}
            defaultValue={product?.[k]}
            required={k === "description"}
          />
        </label>
      ))}
      <div className="row">
        {images.map((url, i) => (
          <div key={i} className="grid gap-2 text-sm">
            <img
              className="w-16 h-16 object-cover"
              src={imageSrc(url)}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <button
              className="link"
              type="button"
              disabled={busy}
              onClick={() => {
                if (confirm("Remove this image from the product?"))
                  setImages(images.filter((_, j) => i !== j));
              }}
            >
              Remove
            </button>
            {i === 0 ? (
              <span>Cover</span>
            ) : (
              <button
                disabled={busy}
                type="button"
                className="link"
                onClick={() =>
                  setImages([url, ...images.filter((_, j) => i !== j)])
                }
              >
                Set cover
              </button>
            )}
          </div>
        ))}
      </div>
      <label>
        Upload product image
        <input
          className="field"
          type="file"
          disabled={busy || images.length >= 12}
          accept="image/png,image/jpeg,image/webp"
          onChange={upload}
        />
      </label>
      <h3>Sizes and pricing</h3>
      <p className="text-body-sm">
        Set the selling price below MRP to show a discount.
      </p>
      {variants.map((v, i) => {
        const patch = (d) =>
          setVariants(variants.map((x, j) => (i === j ? { ...x, ...d } : x)));
        return (
          <div key={v.id || i} className="box">
            <div className="grid grid-cols-2 gap-3">
              {["size", "price", "mrp", "stock"].map((k) => {
                const n = ["price", "mrp"].includes(k) ? 100 : 1;
                return (
                  <label key={k}>
                    {k.toUpperCase()} {n === 100 ? "₹" : ""}
                    <input
                      required
                      className="field"
                      type={k === "size" ? "text" : "number"}
                      step={1 / n}
                      min={n === 100 ? 0.01 : 0}
                      value={k === "size" ? v[k] : v[k] / n}
                      onChange={(e) =>
                        patch({
                          [k]:
                            k === "size"
                              ? e.target.value
                              : Math.round(+e.target.value * n),
                        })
                      }
                    />
                  </label>
                );
              })}
            </div>
            <details>
              <summary>Bundle contents ({v.parts.length})</summary>
              {Object.values<any>(lookup)
                .filter((x) => x.productId !== product?.id && !x.parts.length)
                .map((x) => (
                  <label key={x.id}>
                    <input
                      type="checkbox"
                      checked={v.parts.includes(x.id)}
                      onChange={(e) =>
                        patch({
                          parts: e.target.checked
                            ? [...v.parts, x.id]
                            : v.parts.filter((k) => k !== x.id),
                        })
                      }
                    />{" "}
                    {x.p.name} {x.size}
                  </label>
                ))}
            </details>
            {variants.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  if (confirm("Remove this size?"))
                    setVariants(variants.filter((_, j) => i !== j));
                }}
              >
                Remove size
              </button>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className="outlineBtn"
        disabled={variants.length >= 25}
        onClick={() => setVariants([...variants, blank])}
      >
        Add size
      </button>
      <p role="alert">{busy ? "Uploading…" : note}</p>
      <SubmitButton busy={busy || saving}>Save Product</SubmitButton>
    </form>
  );
}
