import { CustomerOrders } from "../screens/customer/CustomerOrders";
import { useLogout } from "../hooks/useAuth";
import { Profile } from "../screens/customer/ProfilePage";
import { AccountSettings } from "../screens/customer/AccountSettingsPage";
import { Password } from "../screens/customer/PasswordPage";
import { Addresses } from "../screens/customer/AddressesPage";
const sections = [
  ["/account", "person", "My Profile"],
  ["/orders", "inventory_2", "My Orders"],
  ["/account/addresses", "location_on", "Saved Addresses"],
  ["/account/settings", "settings", "Account Settings"],
  ["/account/password", "lock", "Change Password"],
];

export function AccountLayout({ ctx }) {
  const logout = useLogout(ctx);
  const {
    store: { user },
    path,
    slug,
    params,

    busy,
  } = ctx;
  const orders = path === "orders" || path === "order-success";
  const orderId = path === "order-success" ? params.get("id") : slug;
  const active = orders ? "/orders" : slug ? "/account/" + slug : "/account";
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <main className="wrap dashboard">
      <aside className="self-start lg:sticky lg:top-24 min-w-0">
        <div className="rounded-lg border border-outline-variant overflow-hidden bg-surface-container-low">
          <div className="flex items-center gap-3 px-5 py-5 bg-primary text-on-primary">
            <span
              aria-hidden="true"
              className="grid place-items-center h-12 w-12 rounded-full bg-natural-beige text-primary font-headline text-xl shrink-0"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="text-label-md uppercase tracking-widest">
                My account
              </p>
              <p className="font-headline text-xl break-words">{user.name}</p>
            </div>
          </div>
          <nav aria-label="Account" className="account-nav">
            {sections.map(([href, icon, title]) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? "page" : undefined}
              >
                <span aria-hidden="true" className="material-symbols-outlined">
                  {icon}
                </span>
                {title}
              </a>
            ))}
            {user.admin && (
              <a href="/admin">
                <span aria-hidden="true" className="material-symbols-outlined">
                  dashboard
                </span>
                Admin Dashboard
              </a>
            )}
            <button disabled={busy} onClick={logout}>
              <span aria-hidden="true" className="material-symbols-outlined">
                logout
              </span>
              Sign out
            </button>
          </nav>
        </div>
      </aside>
      <div className="min-w-0 stack panel-enter">
        {orders ? (
          <CustomerOrders ctx={ctx} id={orderId} />
        ) : slug === "addresses" ? (
          <Addresses ctx={ctx} />
        ) : slug === "password" ? (
          <Password ctx={ctx} />
        ) : slug === "settings" ? (
          <AccountSettings ctx={ctx} />
        ) : (
          <Profile ctx={ctx} />
        )}
      </div>
    </main>
  );
}
