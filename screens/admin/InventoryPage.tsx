import { values } from "../../utils/forms";
import { Thumb } from "../../components/admin/AdminUI";
import { Listing } from "../../components/admin/Listing";
export function Inventory({ admin }) {
  return (
    <Listing
      admin={admin}
      module="inventory"
      initial={admin.ctx.params.get("filter") || ""}
      headers={["Active product", "Size", "Available units", "Update stock"]}
      render={(v) => (
        <tr key={v.id}>
          <td>
            <div className="flex items-center gap-3">
              <Thumb src={v.product.images[0]} />
              {v.product.name}
            </div>
          </td>
          <td>{v.size}</td>
          <td>{v.stock}</td>
          <td>
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const stock = Number(values(e).stock);
                if (
                  stock >= v.stock ||
                  confirm("Reduce available stock to " + stock + "?")
                )
                  admin.save("inventory/" + v.id, {
                    stock,
                    originalStock: v.stock,
                  });
              }}
            >
              <input
                name="stock"
                type="number"
                aria-label={"Stock for " + v.product.name + " " + v.size}
                required
                min="0"
                max="100000"
                defaultValue={v.stock}
                className="field !w-24 !mt-0"
              />
              <button className="link" disabled={admin.ctx.busy}>
                Save
              </button>
            </form>
          </td>
        </tr>
      )}
    />
  );
}
