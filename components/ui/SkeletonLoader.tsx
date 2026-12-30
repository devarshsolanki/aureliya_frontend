export function Skeleton({ className = "" }) {
  return <div aria-hidden="true" className={"skeleton " + className} />;
}
export function PageSkeleton() {
  return (
    <main className="wrap stack" aria-busy="true">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-5 w-1/2" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
        {[0, 1, 2, 3].map((item) => (
          <div className="stack" key={item}>
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        ))}
      </div>
    </main>
  );
}
