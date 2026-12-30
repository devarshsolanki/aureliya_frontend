import { Icon } from "./AdminUI";
import { links, productLinks, statuses } from "../../constants/admin";
export function AdminSidebar({ section, filter, close, logout, busy }) {
  return (
    <aside className="admin-sidebar">
      <div className="flex items-center gap-3 px-3 mb-6">
        <img alt="" className="w-11 rounded-full bg-surface" src="/logo.png" />
        <div>
          <div className="font-headline text-xl">Aureliya</div>
          <span className="uppercase text-xs tracking-widest text-natural-beige">
            Store admin
          </span>
        </div>
        <button
          aria-label="Close sidebar"
          className="ml-auto lg:hidden"
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </div>
      <nav
        aria-label="Administration"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        {links.map(([key, icon, title]) => {
          const group = key === "products" || key === "orders";
          const selected =
            key === "products"
              ? productLinks.some(([p]) => section === p)
              : section === key;
          const label = (
            <>
              <Icon name={icon} />
              {title}
            </>
          );
          if (!group)
            return (
              <a
                aria-current={selected ? "page" : undefined}
                key={key}
                href={key ? "/admin/" + key : "/admin"}
              >
                {label}
              </a>
            );
          return (
            <details key={key} open={selected}>
              <summary>
                {label}
                <span className="ml-auto">
                  <Icon name="expand_more" />
                </span>
              </summary>
              {key === "products"
                ? productLinks.map(([slug, name]) => (
                    <a
                      key={slug}
                      aria-current={section === slug ? "page" : undefined}
                      href={"/admin/" + slug}
                    >
                      {name}
                    </a>
                  ))
                : ["", ...statuses].map((status) => (
                    <a
                      key={status}
                      aria-current={
                        selected && filter === status ? "page" : undefined
                      }
                      href={
                        "/admin/orders" +
                        (status ? "?filter=" + encodeURIComponent(status) : "")
                      }
                    >
                      {status
                        ? status === "Awaiting payment"
                          ? status
                          : status + " Orders"
                        : "All Orders"}
                    </a>
                  ))}
            </details>
          );
        })}
        <button disabled={busy} onClick={logout}>
          <Icon name="logout" />
          Sign out
        </button>
      </nav>
    </aside>
  );
}
