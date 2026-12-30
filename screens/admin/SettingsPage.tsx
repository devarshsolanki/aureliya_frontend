import { values } from "../../utils/forms";
import { SubmitButton } from "../../components/ui/FormControls";
import { Data } from "../../components/admin/AdminData";
export function Settings({ admin }) {
  return (
    <Data path="/settings" revision={admin.revision}>
      {(config) => (
        <form
          className="box max-w-2xl"
          onSubmit={(e) => {
            e.preventDefault();
            const data = values(e);
            admin.save("settings", {
              ...data,
              lowStock: Number(data.lowStock),
            });
          }}
        >
          <h2>Store contact</h2>
          <p>These details appear in the customer footer and support pages.</p>
          <label>
            Support email
            <input
              className="field"
              type="email"
              name="email"
              required
              defaultValue={config.email}
            />
          </label>
          <label>
            Support phone
            <input
              className="field"
              type="tel"
              name="phone"
              required
              defaultValue={config.phone}
            />
          </label>
          <label>
            Low-stock threshold per size
            <input
              className="field"
              type="number"
              name="lowStock"
              min="0"
              max="100000"
              required
              defaultValue={config.lowStock}
            />
          </label>
          <SubmitButton busy={admin.ctx.busy}>Save settings</SubmitButton>
        </form>
      )}
    </Data>
  );
}
