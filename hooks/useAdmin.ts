import { useState } from "react";
import { saveRecord } from "../services/admin";
export function useAdmin(ctx) {
  const [revision, update] = useState(0),
    [panel, show] = useState<any>(),
    [error, setError] = useState("");
  const refresh = () => update((n) => n + 1);
  const close = () => {
    show(null);
    setError("");
  };
  function save(endpoint, data?, after?, message = "Changes saved") {
    if (!data && !confirm("Delete this record? This action cannot be undone."))
      return;
    setError("");
    ctx.run(async () => {
      try {
        await saveRecord(endpoint,data);
        if (
          /^(products|inventory|categories|banners|settings|reviews|coupons)(\/|$)/.test(
            endpoint,
          )
        )
          await ctx.refreshStore();
        close();
        refresh();
        ctx.toast(message);
        await after?.();
      } catch (e) {
        setError(e.message);
        throw e;
      }
    });
  }
  const admin = {
    ctx,
    revision,
    show: (render) => show(() => render),
    save,
    refresh,
  };
  return { admin, refresh, error, panel, close };
}
