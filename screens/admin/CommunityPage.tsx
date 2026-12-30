import { Badge } from "../../components/admin/AdminUI";
import { Listing } from "../../components/admin/Listing";
export function Community({ admin, module }) {
  if (module === "reviews")
    return (
      <Listing
        admin={admin}
        module={module}
        headers={["Product", "Review", "Visibility", "Actions"]}
        render={(r) => (
          <tr key={r.id}>
            <td>{r.product.name}</td>
            <td>
              {r.stars} / 5 · {r.body}
            </td>
            <td>
              <Badge status={r.approved ? "Approved" : "Hidden"} />
            </td>
            <td>
              <div className="admin-actions">
                <button
                  onClick={() => {
                    if (!r.approved || confirm("Hide this review?"))
                      admin.save("reviews", {
                        id: r.id,
                        approved: !r.approved,
                      });
                  }}
                >
                  {r.approved ? "Hide" : "Approve"}
                </button>
                <button onClick={() => admin.save("reviews/" + r.id)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        )}
      />
    );
  return (
    <Listing
      admin={admin}
      module={module}
      headers={["Subscriber", "Action"]}
      render={(subscriber) => (
        <tr key={subscriber.email}>
          <td>{subscriber.email}</td>
          <td>
            <button
              className="link"
              onClick={() =>
                admin.save(
                  "subscribers/" + encodeURIComponent(subscriber.email),
                )
              }
            >
              Remove
            </button>
          </td>
        </tr>
      )}
    />
  );
}
