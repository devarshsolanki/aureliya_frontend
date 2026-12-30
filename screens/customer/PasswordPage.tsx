import { useRouter } from "next/router";
import { updatePassword } from "../../services/customer";
import { passwordError, values } from "../../utils/forms";
import {
  SubmitButton,
  CurrentPassword,
} from "../../components/ui/FormControls";
export function Password({ ctx }) {
  const router = useRouter();
  const { run, busy, refreshSession, toast } = ctx;
  return (
    <>
      <h1>Change Password</h1>
      <form
        className="box"
        onSubmit={(e) => {
          e.preventDefault();
          const { current, password, confirm } = values(e);
          const error = passwordError(current, password, confirm);
          if (error) return toast(error);
          run(async () => {
            await updatePassword({ current, password });
            await refreshSession();
            await router.replace("/login");
            toast("Password updated. Sign in with your new password.");
          });
        }}
      >
        <p>
          Use at least 10 characters. You’ll need to sign in again on all
          devices.
        </p>
        <CurrentPassword />
        <label>
          New password
          <input
            autoComplete="new-password"
            className="field"
            name="password"
            type="password"
            minLength={10}
            maxLength={72}
            required
          />
        </label>
        <label>
          Confirm new password
          <input
            autoComplete="new-password"
            className="field"
            name="confirm"
            type="password"
            minLength={10}
            maxLength={72}
            required
          />
        </label>
        <SubmitButton busy={busy}>Update and sign out</SubmitButton>
      </form>
    </>
  );
}
