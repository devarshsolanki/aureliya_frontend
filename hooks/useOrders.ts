import { useEffect, useState } from "react";
import { getOrders } from "../services/customer";
export function useOrders(id) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [revision, retry] = useState(0);
  function reload() {
    setError("");
    setData(null);
    retry((n) => n + 1);
  }
  useEffect(() => {
    let active = true,
      loading = false;
    function refresh() {
      if (document.hidden || loading) return;
      loading = true;
      getOrders(id)
        .then((result) => {
          if (active) {
            setData(result);
            setError("");
          }
        })
        .catch((e) => {
          if (active) setError(e.message);
        })
        .finally(() => {
          loading = false;
        });
    }
    refresh();
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      active = false;
    };
  }, [id, revision]);
  return { data, error, reload };
}
