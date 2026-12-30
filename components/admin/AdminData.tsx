import { useEffect, useState } from "react";
import { getAdminData } from "../../services/admin";
import { Skeleton } from "../ui/SkeletonLoader";
export function Data({ path, revision = 0, children }) {
  const [attempt, retry] = useState(0);
  const [result, set] = useState<any>();
  const key = JSON.stringify([path, revision, attempt]);
  useEffect(() => {
    let live = true;
    getAdminData(path)
      .then((data) => {
        if (live) set({ key, data });
      })
      .catch((error) => {
        if (live) set({ key, error: error.message });
      });
    return () => {
      live = false;
    };
  }, [key, path]);
  if (result?.key !== key)
    return (
      <div className="stack" aria-busy="true">
        {[1, 2, 3].map((n) => (
          <Skeleton key={n} className="h-24 w-full" />
        ))}
      </div>
    );
  if (result.error)
    return (
      <div className="box">
        <p role="alert">{result.error}</p>
        <button className="link" onClick={() => retry((n) => n + 1)}>
          Retry
        </button>
      </div>
    );
  return children(result.data);
}
