import { Badge } from "../../components/admin/AdminUI";
import { OrderList } from "./OrdersPage";
import { Data } from "../../components/admin/AdminData";
import { Listing } from "../../components/admin/Listing";
function Customer({ admin, id }) {
  return (
    <Data path={"/customers/" + id}>
      {(person) => (
        <>
          <h2>{person.name}</h2>
          <p>
            {person.email} · {person.verified ? "Verified" : "Unverified"}
          </p>
          {person.phone && <p>{person.phone}</p>}
          <div className="row">
            <Badge status={person.suspended ? "Suspended" : "Active"} />
            <button
              className="outlineBtn"
              disabled={admin.ctx.busy}
              onClick={() => {
                if (
                  confirm(
                    person.suspended
                      ? "Restore this customer’s access?"
                      : "Suspend this customer and sign them out on all devices?",
                  )
                )
                  admin.save("customers/" + id, {
                    suspended: !person.suspended,
                  });
              }}
            >
              {person.suspended ? "Reactivate account" : "Suspend account"}
            </button>
          </div>
          {person.addresses.map((a, i) => (
            <address key={i} className="not-italic text-body-sm">
              {i === 0 ? "Default · " : ""}
              {a.name} · {a.street}, {a.city}, {a.state} {a.pin} · {a.phone}
            </address>
          ))}
          <h2>Order history ({person._count.orders})</h2>
          <OrderList admin={admin} customer={id} />
        </>
      )}
    </Data>
  );
}
export function Customers({ admin }) {
  return (
    <Listing
      admin={admin}
      module="customers"
      headers={["Customer", "Email", "Mobile", "Orders", "Access", "Profile"]}
      render={(user) => (
        <tr key={user.id}>
          <td>
            <strong>{user.name}</strong>
          </td>
          <td>
            {user.email}
            <p className="text-xs">
              {user.verified ? "Verified" : "Unverified"}
            </p>
          </td>
          <td>{user.phone || "—"}</td>
          <td>{user._count.orders}</td>
          <td>
            <Badge status={user.suspended ? "Suspended" : "Active"} />
          </td>
          <td>
            <button
              className="link"
              onClick={() =>
                admin.show((a) => <Customer admin={a} id={user.id} />)
              }
            >
              View profile
            </button>
          </td>
        </tr>
      )}
    />
  );
}
