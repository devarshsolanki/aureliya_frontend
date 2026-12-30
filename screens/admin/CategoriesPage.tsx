import { values } from "../../utils/forms";
import { SubmitButton } from "../../components/ui/FormControls";
import { Listing } from "../../components/admin/Listing";
function Category({ admin, item = undefined }) {
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        admin.save("categories", { id: item?.id, name: values(e).name });
      }}
    >
      <h2>{item ? "Edit category" : "Add category"}</h2>
      <label>
        Category name
        <input
          className="field"
          name="name"
          required
          maxLength={120}
          defaultValue={item?.name}
        />
      </label>
      <SubmitButton busy={admin.ctx.busy}>Save category</SubmitButton>
    </form>
  );
}
export function Categories({ admin }) {
  return (
    <div className="stack">
      <button
        className="btn self-start"
        onClick={() => admin.show((a) => <Category admin={a} />)}
      >
        Add category
      </button>
      <Listing
        admin={admin}
        module="categories"
        headers={["Category", "Actions"]}
        render={(item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>
              <div className="admin-actions">
                <button
                  onClick={() =>
                    admin.show((a) => <Category admin={a} item={item} />)
                  }
                >
                  Edit
                </button>
                <button onClick={() => admin.save("categories/" + item.id)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
