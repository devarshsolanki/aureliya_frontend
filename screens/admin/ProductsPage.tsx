import { useRouter } from "next/router";
import { money, imageSrc } from "../../utils/format";
import { Thumb, Badge, Table } from "../../components/admin/AdminUI";
import { Editor } from "../../components/admin/ProductEditor";
import { Data } from "../../components/admin/AdminData";
import { Listing } from "../../components/admin/Listing";
export function ProductForm({ admin, product = undefined }) {
  const router = useRouter();
  return (
    <Editor
      product={product}
      store={admin.ctx.store}
      lookup={admin.ctx.lookup}
      saving={admin.ctx.busy}
      save={(path, data) =>
        admin.save(
          path,
          data,
          product ? undefined : () => router.push("/admin/products"),
          "Product saved",
        )
      }
    />
  );
}

function ProductView({ product }) {
  return (
    <>
      <h2>{product.name}</h2>
      <div className="flex flex-wrap gap-3">
        {product.images.map((src) => (
          <img
            key={src}
            className="w-24 h-24 rounded object-cover"
            alt={product.name}
            src={imageSrc(src)}
          />
        ))}
      </div>
      <p>
        {product.categories.map((c) => c.name).join(" · ")} ·{" "}
        {product.active ? "Active" : "Disabled"}
      </p>
      <p>{product.description}</p>
      <Table headers={["Size", "Price", "MRP", "Stock"]}>
        {product.variants.map((v) => (
          <tr key={v.id}>
            <td>{v.size}</td>
            <td>{money(v.price)}</td>
            <td>{money(v.mrp)}</td>
            <td>{v.stock}</td>
          </tr>
        ))}
      </Table>
      {["benefits", "usage", "ingredients", "badge"].map(
        (key) =>
          product[key] && (
            <p key={key}>
              <strong className="capitalize">{key}</strong> · {product[key]}
            </p>
          ),
      )}
      {product.active && (
        <a className="link" href={"/products/" + product.id}>
          View in shop
        </a>
      )}
    </>
  );
}

export function Products({ admin }) {
  function view(id, edit) {
    admin.show((a) => (
      <Data path={"/products/" + id}>
        {(product) =>
          edit ? (
            <ProductForm product={product} admin={a} />
          ) : (
            <ProductView product={product} />
          )
        }
      </Data>
    ));
  }
  return (
    <div className="stack">
      <div className="row">
        <p>Manage listings, pricing and visibility.</p>
        <a className="btn" href="/admin/add">
          Add Product
        </a>
      </div>
      <Listing
        admin={admin}
        module="products"
        initial={admin.ctx.params.get("filter") || ""}
        headers={[
          "Product",
          "Categories",
          "Prices",
          "Stock",
          "Status",
          "Actions",
        ]}
        render={(p) => (
          <tr key={p.id}>
            <td>
              <button
                className="flex gap-3 items-center text-left font-bold"
                onClick={() => view(p.id, false)}
              >
                <Thumb src={p.images[0]} />
                {p.name}
              </button>
            </td>
            <td>{p.categories.map((c) => c.name).join(", ")}</td>
            <td>
              {p.variants.map((v) => (
                <div key={v.id}>
                  {v.size} · {money(v.price)}
                </div>
              ))}
            </td>
            <td>{p.variants.reduce((n, v) => n + v.stock, 0)}</td>
            <td>
              <Badge status={p.active ? "Active" : "Disabled"} />
            </td>
            <td>
              <div className="admin-actions">
                <button onClick={() => view(p.id, false)}>View</button>
                <button onClick={() => view(p.id, true)}>Edit</button>
                <button
                  disabled={admin.ctx.busy}
                  onClick={() => {
                    if (
                      !p.active ||
                      confirm("Hide this product from the shop?")
                    )
                      admin.save("products/" + p.id + "/status", {
                        active: !p.active,
                      });
                  }}
                >
                  {p.active ? "Disable" : "Enable"}
                </button>
                <button
                  disabled={admin.ctx.busy}
                  onClick={() => admin.save("products/" + p.id)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
