import { requestVerification, updateEmail } from "../../services/customer";
import { values } from "../../utils/forms";
import {
  SubmitButton,
  CurrentPassword,
} from "../../components/ui/FormControls";
export function AccountSettings({ ctx }) {
  const {
    store: { user },
    run,
    busy,
    refreshSession,
    toast,
  } = ctx;
  return (
    <>
      <h1>Account Settings</h1>
      <section className="box">
        <h2>Sign-in email</h2>
        <p className="break-words">{user.email}</p>
        <div className="row">
          <span className="text-label-lg">
            {user.verified ? "Email verified" : "Email not verified"}
          </span>
          {!user.verified && user.canVerify && (
            <button
              type="button"
              className="link"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await requestVerification();
                  toast("Check your inbox for the verification link.");
                })
              }
            >
              Send verification
            </button>
          )}
        </div>
      </section>
      <form
        className="box"
        key={user.email}
        onSubmit={(e) => {
          e.preventDefault();
          const data = values(e);
          run(async () => {
            await updateEmail(data);
            await refreshSession();
            toast("Email updated. Use your new email to sign in.");
          });
        }}
      >
        <h2>Change email</h2>
        <p>
          Changing your email signs you out on other devices and resets email
          verification.
        </p>
        <label>
          New email address
          <input
            name="email"
            className="field"
            autoComplete="email"
            type="email"
            maxLength={254}
            required
          />
        </label>
        <CurrentPassword />
        <SubmitButton busy={busy}>Update email</SubmitButton>
      </form>
    </>
  );
}
