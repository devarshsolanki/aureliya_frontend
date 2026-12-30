import { useState } from "react";
import { money } from "../../utils/format";
import { values } from "../../utils/forms";
import { Icon, Dates, Table } from "../../components/admin/AdminUI";
import { orderColumns, orderRow } from "./OrdersPage";
import { Data } from "../../components/admin/AdminData";
function Chart({ series, field, title }) {
  const max = Math.max(1, ...series.map((point) => point[field]));
  return (
    <section className="box">
      <h2>{title}</h2>
      {series.length ? (
        <div className="chart">
          {series.map((point) => (
            <div className="chart-column" key={point.period}>
              <span>
                {field === "orders" ? point.orders : money(point.revenue)}
              </span>
              <div className="chart-track">
                <div
                  className={
                    field === "orders" ? "bg-primary" : "bg-forest-green"
                  }
                  style={{ height: (100 * point[field]) / max + "%" }}
                />
              </div>
              <span>{point.period}</span>
            </div>
          ))}
        </div>
      ) : (
        <p>No orders in this period.</p>
      )}
    </section>
  );
}

function Report({ admin, data, reports }) {
  const { stats, series, recent, limit, daily } = data;
  const cards = [
    ["Total revenue", money(stats.revenue), "payments", "reports"],
    ["Total orders", stats.orders, "inventory_2", "orders"],
    ["Pending orders", stats.pending, "schedule", "orders?filter=Pending"],
    [
      "Delivered orders",
      stats.delivered,
      "local_shipping",
      "orders?filter=Delivered",
    ],
    ["Cancelled orders", stats.cancelled, "cancel", "orders?filter=Cancelled"],
    ["Total customers", stats.customers, "group", "customers"],
    ["Total products", stats.products, "local_florist", "products"],
    ["Low-stock products", stats.low, "inventory", "products?filter=low"],
  ];
  return (
    <>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-5">
        {cards.map(([label, value, icon, href]) => (
          <a key={label} href={"/admin/" + href} className="admin-stat">
            <span className="flex items-center justify-between gap-1">
              {label}
              <Icon name={icon} />
            </span>
            <strong>{value}</strong>
          </a>
        ))}
      </div>
      <p className="text-body-sm text-on-surface-variant">
        Revenue counts paid, non-cancelled orders by placement date (IST).
        Customer and product totals are current. Low stock includes active
        products with a size at or below {limit} units.
      </p>
      <div className="grid xl:grid-cols-2 gap-5">
        <Chart
          series={series}
          title={daily ? "Daily orders" : "Monthly orders"}
          field="orders"
        />
        <Chart
          series={series}
          title={daily ? "Daily revenue" : "Monthly revenue"}
          field="revenue"
        />
      </div>
      {reports ? (
        <section className="stack">
          <h2>Sales by period</h2>
          {series.length ? (
            <Table
              headers={[
                "Period",
                "Orders",
                "Paid",
                "Delivered",
                "Cancelled",
                "Revenue",
                "Average paid order",
              ]}
            >
              {series.map((point) => (
                <tr key={point.period}>
                  <td>{point.period}</td>
                  <td>{point.orders}</td>
                  <td>{point.paid}</td>
                  <td>{point.delivered}</td>
                  <td>{point.cancelled}</td>
                  <td>{money(point.revenue)}</td>
                  <td>
                    {point.paid
                      ? money(Math.round(point.revenue / point.paid))
                      : "—"}
                  </td>
                </tr>
              ))}
            </Table>
          ) : (
            <p>No sales to report.</p>
          )}
        </section>
      ) : (
        <section className="stack">
          <div className="row">
            <h2>Recent orders</h2>
            <a className="link" href="/admin/orders">
              All orders
            </a>
          </div>
          {recent.length ? (
            <Table headers={orderColumns}>
              {recent.map((o) => orderRow(admin, o))}
            </Table>
          ) : (
            <p>No orders in this period.</p>
          )}
        </section>
      )}
    </>
  );
}
export function Sales({ admin, reports }) {
  const [range, set] = useState("");
  return (
    <div className="stack">
      <form
        className="tools"
        onSubmit={(e) => {
          e.preventDefault();
          const query = new URLSearchParams();
          for (const [key, value] of Object.entries(values(e)))
            if (value) query.set(key, String(value));
          set(query.toString());
        }}
        onReset={() => set("")}
      >
        <Dates />
        <button className="btn">Apply dates</button>
        <button className="link" type="reset">
          All time
        </button>
      </form>
      <Data path={range ? "?" + range : ""} revision={admin.revision}>
        {(data) => <Report data={data} admin={admin} reports={reports} />}
      </Data>
    </div>
  );
}
