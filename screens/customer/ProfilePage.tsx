import { updateProfile } from "../../services/customer";
import { fieldPatterns, values } from "../../utils/forms";
import { SubmitButton } from "../../components/ui/FormControls";
export function Profile({ ctx }) {
  const {
    store: { user },
    run,
    busy,
    refreshSession,
    toast,
  } = ctx;
  const primary = user.addresses[0];
  return (
    <>
      <h1>My Profile</h1>
      <form
        className="box"
        key={JSON.stringify([user.name, user.phone])}
        onSubmit={(e) => {
          e.preventDefault();
          const data = values(e);
          run(async () => {
            await updateProfile({
              name: data.name,
              phone: data.phone || null,
            });
            await refreshSession();
            toast("Profile updated");
          });
        }}
      >
        <h2>Personal information</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <label>
            Full name
            <input
              autoComplete="name"
              name="name"
              className="field"
              required
              maxLength={120}
              pattern=".*\S.*"
              defaultValue={user.name}
            />
          </label>
          <label>
            Mobile number
            <input
              type="tel"
              name="phone"
              autoComplete="tel-national"
              inputMode="numeric"
              maxLength={10}
              pattern={fieldPatterns.phone}
              title="Enter a 10-digit Indian mobile number"
              placeholder="10-digit mobile number"
              className="field"
              defaultValue={user.phone || ""}
            />
          </label>
        </div>
        <div className="row py-4 border-y border-outline-variant">
          <div className="min-w-0">
            <p className="text-label-md">Email address</p>
            <p className="break-words">{user.email}</p>
          </div>
          <a className="link" href="/account/settings">
            Change email
          </a>
        </div>
        <SubmitButton busy={busy}>Save changes</SubmitButton>
      </form>
      <div className="grid sm:grid-cols-2 gap-5">
        <section className="box flex flex-col items-start">
          <span
            className="material-symbols-outlined text-forest-green"
            aria-hidden="true"
          >
            local_shipping
          </span>
          <h2>Orders</h2>
          <p className="flex-1">
            Review your purchases, payments and delivery updates.
          </p>
          <a className="link" href="/orders">
            View orders
          </a>
        </section>
        <section className="box flex flex-col items-start">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-forest-green"
          >
            location_on
          </span>
          <h2>Default address</h2>
          <p className="break-words w-full flex-1">
            {primary
              ? [primary.street, primary.city, primary.state, primary.pin].join(
                  ", ",
                )
              : "Save a delivery address for faster checkout."}
          </p>
          <a href="/account/addresses" className="link">
            {primary ? "Manage addresses" : "Add an address"}
          </a>
        </section>
      </div>
    </>
  );
}
