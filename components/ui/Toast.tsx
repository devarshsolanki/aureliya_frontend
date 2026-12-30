export function Toast({ busy, message }) {
  return (
    <div
      role="status"
      key={busy ? "busy" : message}
      className="toast pointer-events-none fixed bottom-5 right-5 max-w-[90vw] z-50 bg-primary text-white p-4 rounded"
    >
      {busy ? "Working…" : message}
    </div>
  );
}
