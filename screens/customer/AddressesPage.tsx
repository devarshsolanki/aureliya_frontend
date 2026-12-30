import { useState } from "react";
import { updateProfile } from "../../services/customer";
import { values, addressFields } from "../../utils/forms";
import { SubmitButton, Fields } from "../../components/ui/FormControls";
export function Addresses({ ctx }) {
  const {
    store: { user },
    busy,
    run,
    toast,
    refreshSession,
  } = ctx;
  const addresses = user.addresses;
  const [editing, setEditing] = useState<number | null>(null);
  // The first saved address is the checkout default, including for legacy accounts.
  function save(list, message) {
    run(async () => {
      await updateProfile({ addresses: list });
      await refreshSession();
      setEditing(null);
      toast(message);
    });
  }
  const without = (index) => addresses.filter((_, i) => i !== index);
  return (
    <>
      <div className="row">
        <h1>Saved Addresses</h1>
        {editing === null && addresses.length < 10 && (
          <button
            className="btn"
            disabled={busy}
            onClick={() => setEditing(addresses.length)}
          >
            Add address
          </button>
        )}
      </div>
      {editing !== null ? (
        <form
          className="box"
          onSubmit={(e) => {
            e.preventDefault();
            const { primary, ...address } = values(e);
            const list = without(editing);
            list.splice(primary ? 0 : editing, 0, address);
            save(list, "Address saved");
          }}
        >
          <h2>{addresses[editing] ? "Edit address" : "New address"}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Fields
              names={addressFields}
              data={
                addresses[editing] || {
                  name: user.name,
                  phone: user.phone || "",
                }
              }
            />
          </div>
          {editing > 0 && (
            <label className="flex items-center gap-2">
              <input
                name="primary"
                type="checkbox"
                className="text-forest-green"
              />
              Use as default delivery address
            </label>
          )}
          <div className="row">
            <SubmitButton busy={busy}>Save address</SubmitButton>
            <button
              type="button"
              disabled={busy}
              className="link"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : addresses.length ? (
        <div className="grid sm:grid-cols-2 gap-5">
          {addresses.map((a, i) => (
            <article className="box flex flex-col" key={i}>
              <div className="row">
                <h2 className="break-words min-w-0">{a.name}</h2>
                {i === 0 && (
                  <span className="account-badge bg-forest-green text-white">
                    Default
                  </span>
                )}
              </div>
              <address className="break-words not-italic flex-1">
                {a.street}
                <br />
                {a.city}, {a.state} {a.pin}
                <br />
                {a.phone}
              </address>
              <div className="flex flex-wrap gap-4 border-t border-outline-variant pt-4">
                <button
                  disabled={busy}
                  className="link"
                  onClick={() => setEditing(i)}
                >
                  Edit
                </button>
                <button
                  disabled={busy}
                  className="link"
                  onClick={() => {
                    if (confirm("Delete this address?"))
                      save(without(i), "Address deleted");
                  }}
                >
                  Delete
                </button>
                {i > 0 && (
                  <button
                    disabled={busy}
                    className="link"
                    onClick={() =>
                      save([a, ...without(i)], "Default address updated")
                    }
                  >
                    Set as default
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="box text-center">
          <h2>No saved addresses</h2>
          <p>Add your first address to use it as the default at checkout.</p>
        </section>
      )}
    </>
  );
}
