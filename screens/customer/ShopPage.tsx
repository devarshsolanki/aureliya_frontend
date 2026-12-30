import { reveal } from "../../utils/reveal";
import { ProductGrid } from "../../components/products/ProductGrid";
import { SearchBar } from "../../components/ui/SearchBar";
import { Pagination } from "../../components/ui/Pagination";
import { useCatalog } from "../../hooks/useCatalog";
export function ShopPage({ ctx, home = false }) {
  const {
    store,
    categoryId,
    selectCategory,
    search,
    setSearch,
    sort,
    setSort,
    page,
    setPage,
    max,
    limit,
    setLimit,
    products,
    visibleProducts,
    pageSize,
  } = useCatalog(ctx, home);
  const filters = (
    <div className={home ? "flex gap-2 flex-wrap" : "stack category-filters"}>
      {[
        { id: "", name: home ? "All" : "All Categories" },
        ...store.categories,
      ].map((c) => (
        <button
          key={c.id}
          aria-pressed={categoryId === c.id}
          className={
            home
              ? categoryId === c.id
                ? "btn"
                : "outlineBtn"
              : "text-left " +
                (categoryId === c.id ? "font-bold text-forest-green" : "")
          }
          onClick={() => selectCategory(c.id)}
        >
          {!home && (
            <span className="mr-2">{categoryId === c.id ? "◉" : "○"}</span>
          )}
          {c.name}
        </button>
      ))}
    </div>
  );
  return (
    <div className={home ? "max-w-7xl mx-auto px-page-margin" : "wrap"}>
      <div className="row border-b border-outline-variant pb-6">
        <div>
          <h1 ref={reveal}>
            {home
              ? "All Products — Shop Everything"
              : "All Herbal Formulations"}
          </h1>
          <p>
            {home
              ? "Browse our complete botanical catalog and add directly to your bag."
              : "Showing " + products.length + " pure Ayurvedic products"}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <SearchBar
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
          <select
            aria-label="Sort"
            className="field sm:max-w-52"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Best Selling</option>
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="new">New arrivals</option>
          </select>
        </div>
      </div>
      <div className={home ? "stack pt-6" : "grid lg:grid-cols-12 gap-8 pt-8"}>
        {home ? (
          filters
        ) : (
          <aside className="lg:col-span-3 stack">
            <div className="box">
              <h3>Categories</h3>
              {filters}
            </div>
            <label className="box">
              Max Price ₹{limit}
              <input
                type="range"
                className="w-full accent-forest-green"
                min="0"
                max={max}
                value={limit}
                onChange={(e) => {
                  setLimit(+e.target.value);
                  setPage(1);
                }}
              />
            </label>
          </aside>
        )}
        <div className={home ? "" : "lg:col-span-9"}>
          <ProductGrid
            ctx={ctx}
            shop={!home}
            className={
              home ? "grid sm:grid-cols-2 lg:grid-cols-4 gap-6" : "gridCards"
            }
            products={visibleProducts}
          />
          {!products.length && <h2>No matching herbal products</h2>}
          <Pagination
            pageSize={pageSize}
            home={home}
            total={products.length}
            page={page}
            setPage={setPage}
          />
        </div>
      </div>
    </div>
  );
}
