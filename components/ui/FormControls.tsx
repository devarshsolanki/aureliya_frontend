import { LoadingSpinner } from "./LoadingSpinner";
import { fieldPatterns } from "../../utils/forms";
export function SubmitButton({
  busy = false,
  className = "btn",
  children,
  ...props
}) {
  return (
    <button {...props} className={className} disabled={busy || props.disabled}>
      {busy && <LoadingSpinner />}
      {children}
    </button>
  );
}
export function Fields({ names, data = {} }) {
  return (
    <>
      {names.split(" ").map((k) => (
        <label
          key={k}
          className={["email", "street"].includes(k) ? "sm:col-span-2" : ""}
        >
          {{
            pin: "PIN Code",
            street: "Street Address",
            phone: "Phone Number",
            name: "Full Name",
            email: "Email Address",
            password: "Password (10+ characters)",
          }[k] || k[0].toUpperCase() + k.slice(1)}
          <input
            className="field"
            name={k}
            required
            defaultValue={data[k]}
            type={["email", "password"].includes(k) ? k : "text"}
            minLength={k === "password" ? 10 : 1}
            pattern={fieldPatterns[k]}
          />
        </label>
      ))}
    </>
  );
}
export function CurrentPassword() {
  return (
    <label>
      Current password
      <input
        name="current"
        autoComplete="current-password"
        className="field"
        type="password"
        required
        minLength={10}
      />
    </label>
  );
}
