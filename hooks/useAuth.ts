import { useState } from "react";
import { useRouter } from "next/router";
import { values } from "../utils/forms";
import { signOut, authenticate } from "../services/session";
export function useAuth(ctx) {
  const router = useRouter(),
    { run, toast, params, path, refreshSession } = ctx,
    token = params.get("token");
  const [mode, setMode] = useState(token ? params.get("kind") : "login");
  const submit = (e) => {
    e.preventDefault();
    const data = values(e);
    run(async () => {
      await authenticate(mode, token, data);
      const user = await refreshSession();
      if (mode === "login" && !token && user?.admin && path !== "checkout") {
        await router.replace("/admin/dashboard");
        return;
      }
      if (mode === "forgot")
        return toast("If registered, check your email for the reset link.");
      if (mode === "reset") {
        toast("Password updated. Sign in with your new password.");
        await router.replace("/login");
      } else if (token || path === "login") await router.replace("/account");
    });
  };
  return { mode, setMode, token, submit };
}
export function useLogout(ctx) {
  const router = useRouter();
  return () =>
    ctx.run(async () => {
      await signOut(ctx.latest.current);
      await ctx.refreshSession();
      await router.replace("/");
      ctx.toast("Signed out");
    });
}
