import { useState } from "react";
import { imageSrc } from "../../utils/format";
import { values } from "../../utils/forms";
import { SubmitButton, Fields } from "../../components/ui/FormControls";
import { Listing } from "../../components/admin/Listing";
import { uploadImage } from "../../services/upload";
function Coupon({ admin, item = undefined }) {
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const data = values(e);
        admin.save("coupons", {
          code: data.code,
          percent: Number(data.percent),
          firstOnly: !!data.firstOnly,
          create: !item,
        });
      }}
    >
      <h2>{item ? "Edit coupon" : "New coupon"}</h2>
      <label>
        Coupon code
        <input
          name="code"
          className="field uppercase"
          required
          maxLength={60}
          readOnly={!!item}
          defaultValue={item?.code}
          pattern="[A-Za-z0-9_\-]+"
        />
      </label>
      <label>
        Discount (%)
        <input
          type="number"
          min={1}
          max={90}
          className="field"
          required
          name="percent"
          defaultValue={item?.percent}
        />
      </label>
      <label>
        <input
          type="checkbox"
          name="firstOnly"
          defaultChecked={item?.firstOnly}
        />{" "}
        First order only
      </label>
      <SubmitButton busy={admin.ctx.busy}>Save coupon</SubmitButton>
    </form>
  );
}

function Banner({ admin, banner, index }) {
  const [image, setImage] = useState(banner.image),
    [uploading, set] = useState(false);
  return (
    <form
      className="box"
      onSubmit={(e) => {
        e.preventDefault();
        admin.save("banners", { ...values(e), image, id: banner.id });
      }}
    >
      <h2>Slide {index + 1}</h2>
      <img
        className="aspect-video w-full object-cover rounded"
        alt={banner.title}
        src={imageSrc(image)}
      />
      <Fields names="tag title subtitle" data={banner} />
      <label>
        Image URL
        <input
          required
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="field"
        />
      </label>
      <label>
        Replace banner image
        <input
          className="field"
          type="file"
          disabled={uploading}
          accept="image/png,image/jpeg,image/webp"
          onChange={async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            set(true);
            try {
              setImage(await uploadImage(file));
            } catch (error) {
              admin.ctx.toast(error.message);
            } finally {
              set(false);
            }
          }}
        />
      </label>
      <SubmitButton busy={uploading || admin.ctx.busy}>
        Save banner
      </SubmitButton>
    </form>
  );
}

export function Promotions({ admin, module }) {
  if (module === "banners")
    return (
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {admin.ctx.store.banners.map((b, i) => (
          <Banner admin={admin} key={b.id} banner={b} index={i} />
        ))}
      </div>
    );
  return (
    <div className="stack">
      <div className="row">
        <p>The homepage promotion uses the AURELIYA15 coupon.</p>
        <button
          className="btn"
          onClick={() => admin.show((a) => <Coupon admin={a} />)}
        >
          Add coupon
        </button>
      </div>
      <Listing
        admin={admin}
        module="coupons"
        headers={["Code", "Discount", "Eligibility", "Actions"]}
        render={(c) => (
          <tr key={c.code}>
            <td>
              <strong>{c.code}</strong>
            </td>
            <td>{c.percent}%</td>
            <td>{c.firstOnly ? "First order" : "All orders"}</td>
            <td>
              <div className="admin-actions">
                <button
                  onClick={() =>
                    admin.show((a) => <Coupon admin={a} item={c} />)
                  }
                >
                  Edit
                </button>
                <button onClick={() => admin.save("coupons/" + c.code)}>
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
