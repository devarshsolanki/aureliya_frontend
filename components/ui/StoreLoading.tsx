import { Skeleton } from "./SkeletonLoader";
export function StoreLoading({ message, retry }) {
  return (
    <main className="wrap stack" aria-busy="true">
      <h1>AURELIYA Botanics</h1>
      {message ? (
        <>
          <p role="alert">{message}</p>
          <button className="link self-start" onClick={retry}>
            Retry
          </button>
        </>
      ) : (
        <>
          <p>Loading the store…</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((item) => (
              <div className="stack" key={item}>
                <Skeleton className="aspect-square" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-11 w-full" />
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
