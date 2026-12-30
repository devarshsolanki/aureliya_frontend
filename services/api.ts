export async function api(path, data?: any, method = data ? "POST" : "GET") {
  const r = await fetch("/api/v1/" + path, {
    method,
    headers: { "Content-Type": "application/json", "X-Shop": "1" },
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store",
  });
  if (
    (r.status === 401 || r.status === 403) &&
    /^admin(\/|$|\?)/.test(path) &&
    window.location.pathname.startsWith("/admin")
  ) {
    window.location.replace(r.status === 401 ? "/login" : "/account");
  }
  const result = await r.json().catch(() => {
    throw Error("Shop service unavailable. Please retry.");
  });
  if (!r.ok) throw Error(result.error || "Please retry");
  return result;
}
