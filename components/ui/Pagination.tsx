export function Pagination({ home, pageSize, total, page, setPage }) {
  return (
    <div className="pagination flex justify-center items-center gap-3 mt-7">
      {home ? (
        <>
          {total > pageSize && (
            <button
              className="outlineBtn"
              onClick={() => setPage(page * pageSize >= total ? 1 : page + 1)}
            >
              {page * pageSize >= total ? "Show Less" : "Load More Products"}
            </button>
          )}
          <a className="btn" href="/shop">
            View All Products
          </a>
        </>
      ) : (
        total > pageSize && (
          <PageButtons
            page={page}
            total={total}
            pageSize={pageSize}
            setPage={setPage}
          />
        )
      )}
    </div>
  );
}

export function PageButtons({
  page,
  total,
  pageSize,
  setPage,
  compact = false,
}) {
  return (
    <>
      <button
        className="outlineBtn"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>
      {!compact && (
        <>
          {page} / {Math.ceil(total / pageSize)}
        </>
      )}
      <button
        className={compact ? "outlineBtn" : "btn"}
        disabled={page * pageSize >= total}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </>
  );
}
