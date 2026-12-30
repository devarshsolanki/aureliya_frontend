import { Children, cloneElement } from "react";
import { imageSrc } from "../../utils/format";
export function Icon({ name }) {
  return (
    <span aria-hidden="true" className="material-symbols-outlined">
      {name}
    </span>
  );
}

export function Thumb({ src }) {
  return src ? (
    <img
      className="w-12 h-12 rounded object-cover shrink-0"
      alt=""
      loading="lazy"
      src={imageSrc(src)}
    />
  ) : null;
}

export function Badge({ status }) {
  return (
    <span
      className={
        "account-badge inline-block whitespace-nowrap " +
        (["Delivered", "Active", "Paid", "Approved"].includes(status)
          ? "bg-forest-green/10 text-forest-green"
          : ["Cancelled", "Suspended", "Disabled", "Hidden"].includes(status)
            ? "bg-error/10 text-error"
            : "bg-natural-beige/50 text-primary")
      }
    >
      {status}
    </span>
  );
}

export function Dates() {
  return (
    <>
      <label>
        From
        <input className="field" type="date" name="from" />
      </label>
      <label>
        To
        <input className="field" type="date" name="to" />
      </label>
    </>
  );
}

export function Table({ headers, children }) {
  return (
    <div
      className="admin-table"
      role="region"
      aria-label={headers[0] + " table"}
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Keep each mobile card's labels in sync with the column headings. */}
          {Children.map(children, (row) =>
            cloneElement(row, {
              children: Children.map(row.props.children, (cell, index) =>
                cloneElement(cell, { "data-label": headers[index] }),
              ),
            }),
          )}
        </tbody>
      </table>
    </div>
  );
}
