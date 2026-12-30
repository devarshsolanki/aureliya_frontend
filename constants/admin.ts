export const links = [
  ["", "space_dashboard", "Dashboard"],
  ["products", "local_florist", "Products"],
  ["orders", "inventory_2", "Orders"],
  ["customers", "group", "Customers"],
  ["coupons", "sell", "Coupons and Discounts"],
  ["banners", "panorama", "Homepage and Banners"],
  ["reports", "monitoring", "Reports and Analytics"],
  ["reviews", "reviews", "Reviews"],
  ["subscribers", "mail", "Subscribers"],
  ["settings", "settings", "Settings"],
];
export const productLinks = [
  ["products", "All Products"],
  ["add", "Add Product"],
  ["categories", "Categories"],
  ["inventory", "Inventory"],
];
export const statuses = [
  "Awaiting payment",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
export const adminFilters = {
  products: ["active", "disabled", "low"],
  inventory: ["low"],
  customers: ["active", "suspended", "verified", "unverified"],
  orders: statuses,
};
export const adminSorts = {
  products: { name: "Name A–Z", reverse: "Name Z–A", new: "Newest" },
  inventory: { stock: "Lowest stock", name: "Name A–Z", reverse: "Name Z–A" },
  orders: {
    new: "Newest",
    old: "Oldest",
    amount: "Highest total",
    asc: "Lowest total",
  },
  customers: { name: "Name A–Z", reverse: "Name Z–A", orders: "Most orders" },
};
