import { Icon } from "./AdminUI";
export function AdminHeader({ title, user, toggle, refresh }) {
  return (
    <header className="admin-header">
      <button aria-label="Toggle sidebar" onClick={toggle}>
        <Icon name="menu" />
      </button>
      <h1 className="font-headline text-xl md:text-2xl mr-auto">{title}</h1>
      <button onClick={refresh} aria-label="Refresh data" title="Refresh data">
        <Icon name="refresh" />
      </button>
      <a href="/" aria-label="View storefront">
        <Icon name="storefront" />
        <span className="hidden sm:inline">View store</span>
      </a>
      <a href="/account" className="hidden md:flex max-w-48" title="My account">
        <Icon name="account_circle" />
        <span className="truncate">{user.name}</span>
      </a>
    </header>
  );
}
