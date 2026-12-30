import { api } from "./api";
function mergeCarts(serverCart, guestCart) {
  const merged = serverCart.map((line) => ({ ...line }));
  for (const item of guestCart) {
    const existing = merged.find((entry) => entry.id === item.id);
    if (existing) existing.qty = Math.min(99, existing.qty + item.qty);
    else merged.push(item);
  }
  return merged;
}

export async function restoreCart(user) {
  const guest = JSON.parse(localStorage.bag || "[]");
  if (!user) return guest;
  const merged = mergeCarts(user.cart, guest);
  // Clear guest data only once the signed-in cart is safely persisted.
  if (guest.length) {
    await api("cart", merged);
    localStorage.removeItem("bag");
  }
  return merged;
}
export async function loadSession() {
  return (await api("session")).user;
}
export async function signOut(cart) {
  await api("logout", {});
  localStorage.bag = JSON.stringify(cart);
  sessionStorage.clear();
}
export function authenticate(mode, token, data) {
  return api("auth/" + (token ? "token" : mode), { ...data, token });
}
