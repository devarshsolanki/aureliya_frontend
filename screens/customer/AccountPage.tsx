import { SubmitButton, Fields } from "../../components/ui/FormControls";
import { useAuth } from "../../hooks/useAuth";
import { AccountLayout } from "../../layouts/AccountLayout";
export function Account({ ctx }) {
  const { mode, setMode, token, submit } = useAuth(ctx);
  const {
    busy,
    store: { user },
  } = ctx;
  if (!user || token)
    return (
      <main className="wrap max-w-lg">
        <form className="box" onSubmit={submit}>
          <h1>
            {
              {
                login: "Sign in",
                signup: "Create account",
                forgot: "Reset password",
                reset: "New password",
                verify: "Verify email",
              }[mode]
            }
          </h1>
          {mode !== "verify" && (
            <Fields
              names={
                mode === "signup"
                  ? "name email password"
                  : mode === "forgot"
                    ? "email"
                    : mode === "reset"
                      ? "password"
                      : "email password"
              }
            />
          )}
          <SubmitButton className="btn w-full" busy={busy}>
            Continue
          </SubmitButton>
          <div className="row">
            {token ? (
              <a href="/account">Back</a>
            ) : (
              ["login", "signup", "forgot"]
                .filter((k) => k !== mode)
                .map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="link"
                    onClick={() => setMode(k)}
                  >
                    {
                      {
                        login: "Sign in",
                        signup: "Sign up",
                        forgot: "Forgot password?",
                      }[k]
                    }
                  </button>
                ))
            )}
          </div>
        </form>
      </main>
    );
  return <AccountLayout ctx={ctx} />;
}
