import { loadSession } from "../services/session";
import { AdminPage } from "../screens/admin/AdminPage";
import { useEffect, useState } from "react";
import { Modal } from "../components/ui/Modal";
import { useLogout } from "../hooks/useAuth";
import { links, productLinks } from "../constants/admin";
import { AdminSidebar } from "../components/admin/AdminSidebar";
import { AdminHeader } from "../components/admin/AdminHeader";
import { useAdmin } from "../hooks/useAdmin";
export function AdminLayout({ ctx }) {
  const logout = useLogout(ctx);
  const adminId = ctx.store.user.id;
  useEffect(() => {
    let active = true;
    async function verifySession() {
      if (document.hidden) return;
      try {
        const user = await loadSession();
        if (active && (!user?.admin || user.id !== adminId))
          window.location.replace("/login");
      } catch {
        // A temporary network failure does not establish session expiry.
      }
    }
    const timer = window.setInterval(verifySession, 60000);
    window.addEventListener("focus", verifySession);
    return () => {
      active = false;
      window.removeEventListener("focus", verifySession);
      window.clearInterval(timer);
    };
  }, [adminId]);
  const section = ctx.slug === "dashboard" ? "" : ctx.slug || "",
    filter = ctx.params.get("filter") || "";
  const title =
    productLinks.find(([key]) => key === section)?.[1] ||
    links.find(([key]) => key === section)?.[2] ||
    "Administration";
  const [collapsed, collapse] = useState(false),
    [mobile, open] = useState(false);
  const { admin, refresh, error, panel, close } = useAdmin(ctx);
  useEffect(() => {
    close();
    open(false);
  }, [section, filter]);
  useEffect(() => {
    function escape(e) {
      if (e.key === "Escape") open(false);
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  return (
    <div className="admin-shell" data-collapsed={collapsed} data-open={mobile}>
      {mobile && (
        <button
          aria-label="Dismiss sidebar"
          className="fixed inset-0 z-40 bg-primary/40 lg:hidden"
          onClick={() => open(false)}
        />
      )}
      <AdminSidebar
        section={section}
        filter={filter}
        close={() => open(false)}
        logout={logout}
        busy={ctx.busy}
      />
      <div className="admin-workspace min-w-0">
        <AdminHeader
          user={ctx.store.user}
          title={title}
          toggle={() =>
            window.matchMedia("(min-width:1024px)").matches
              ? collapse(!collapsed)
              : open(!mobile)
          }
          refresh={() =>
            ctx.run(async () => {
              await ctx.refreshStore();
              refresh();
              ctx.toast("Updated");
            })
          }
        />
        <main className="admin-main panel-enter" key={section + filter}>
          <AdminPage section={section} filter={filter} admin={admin} />
        </main>
      </div>
      {panel && (
        <Modal close={close}>
          <div className="stack">
            {panel(admin)}
            {error && (
              <p role="alert" className="text-error">
                {error}
              </p>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
