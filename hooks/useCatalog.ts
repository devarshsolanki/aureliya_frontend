import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/router";
import { rating } from "../utils/products";
export function useCatalog(ctx, home) {
  const router = useRouter();
  const { store, params } = ctx;
  const categoryParam = params.get("cat") || "",
    sortParam = params.get("sort") || "";
  const [search, setSearch] = useState(""),
    [homeCategory, setHomeCategory] = useState(categoryParam),
    categoryId = home ? homeCategory : categoryParam,
    [sort, setSort] = useState(sortParam),
    [page, setPage] = useState(1);
  useEffect(() => {
    if (home) setHomeCategory(categoryParam);
    setSort(sortParam);
    setPage(1);
  }, [home, categoryParam, sortParam]);
  const max = useMemo(
      () =>
        Math.max(1000, ...store.products.map((p) => p.variants[0].price / 100)),
      [store.products],
    ),
    [limit, setLimit] = useState(max);
  const products = useMemo(() => {
    const query = search.toLowerCase();
    const products = store.products.filter(
      (p) =>
        (!categoryId || p.categories.some((c) => c.id === categoryId)) &&
        p.name.toLowerCase().includes(query) &&
        p.variants[0].price <= limit * 100,
    );
    const rank = (p) =>
      sort === "new"
        ? Date.parse(p.created)
        : sort === "rating"
          ? rating(p)
          : sort === "low"
            ? -p.variants[0].price
            : sort === "high"
              ? p.variants[0].price
              : sort === "featured"
                ? Number(p.badge === "Featured")
                : Number(p.badge === "Bestseller");
    products.sort((a, b) => rank(b) - rank(a));

    return products;
  }, [store.products, categoryId, search, limit, sort]);
  const pageSize = home ? 4 : 6;
  const visibleProducts = products.slice(
    home ? 0 : pageSize * (page - 1),
    page * pageSize,
  );
  function selectCategory(id) {
    if (home) setHomeCategory(id);
    else {
      const next = new URLSearchParams(params);
      if (id) next.set("cat", id);
      else next.delete("cat");
      void router.replace("/shop" + (next.size ? "?" + next : ""), undefined, {
        shallow: true,
        scroll: false,
      });
    }
    setPage(1);
  }
  return {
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
  };
}
