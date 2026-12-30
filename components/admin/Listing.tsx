import { SearchBar } from "../ui/SearchBar";
import { PageButtons } from "../ui/Pagination";
import { useState } from "react";
import { values } from "../../utils/forms";
import { Dates, Table } from "./AdminUI";
import { adminFilters, adminSorts } from "../../constants/admin";
import { Data } from "./AdminData";
export function Listing({
  admin,
  module,
  headers,
  render,
  customer = "",
  initial = "",
}) {
  const [params, set] = useState(
    new URLSearchParams(initial ? { filter: initial } : {}),
  );
  const [page, go] = useState(1);
  const [reset, clear] = useState(0);
  const query = new URLSearchParams(params);
  if (customer) query.set("customer", customer);
  query.set("page", String(page));
  return (
    <div className="stack min-w-0">
      <form
        className="tools"
        key={reset}
        onSubmit={(e) => {
          e.preventDefault();
          const next = new URLSearchParams();
          for (const [k, v] of Object.entries(values(e)))
            if (v) next.set(k, String(v));
          set(next);
          go(1);
        }}
      >
        <label className="grow">
          Search
          <SearchBar
            className="field"
            name="q"
            maxLength={120}
            placeholder={
              module === "orders"
                ? "Order ID, name, email or mobile"
                : "Search " + module
            }
          />
        </label>
        {adminFilters[module] && (
          <label>
            Filter
            <select name="filter" className="field" defaultValue={initial}>
              <option value="">All</option>
              {adminFilters[module].map((v) => (
                <option value={v} key={v}>
                  {v === "low" ? "Low stock" : v[0].toUpperCase() + v.slice(1)}
                </option>
              ))}
            </select>
          </label>
        )}
        {module === "products" && (
          <label>
            Category
            <select className="field" name="category">
              <option value="">All categories</option>
              {admin.ctx.store.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {adminSorts[module] && (
          <label>
            Sort
            <select name="sort" className="field">
              {Object.entries(adminSorts[module]).map(([k, v]) => (
                <option value={k} key={k}>
                  {String(v)}
                </option>
              ))}
            </select>
          </label>
        )}
        {module === "orders" && <Dates />}
        <button className="btn">Apply</button>
        <button
          type="button"
          className="link"
          onClick={() => {
            set(new URLSearchParams(initial ? { filter: initial } : {}));
            go(1);
            clear((n) => n + 1);
          }}
        >
          Reset
        </button>
      </form>
      <Data path={"/list/" + module + "?" + query} revision={admin.revision}>
        {({ rows, total, size }) => (
          <>
            {rows.length ? (
              <Table headers={headers}>{rows.map(render)}</Table>
            ) : (
              <p className="box text-center">No matching {module}.</p>
            )}
            <div className="row text-body-sm">
              <span>
                {total} results · Page {page} of{" "}
                {Math.max(page, Math.ceil(total / size))}
              </span>
              <div className="flex gap-2">
                <PageButtons
                  compact
                  page={page}
                  total={total}
                  pageSize={size}
                  setPage={go}
                />
              </div>
            </div>
          </>
        )}
      </Data>
    </div>
  );
}
