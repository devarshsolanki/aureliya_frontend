import { ProductForm, Products } from "./ProductsPage";
import { Inventory } from "./InventoryPage";
import { Categories } from "./CategoriesPage";
import { Promotions } from "./PromotionsPage";
import { Community } from "./CommunityPage";
import { Settings } from "./SettingsPage";
import { OrderList } from "./OrdersPage";
import { Customers } from "./CustomersPage";
import { Sales } from "./SalesPage";
export function AdminPage({ section, filter, admin }) {
  switch (section) {
    case "":
    case "reports":
      return <Sales admin={admin} reports={section === "reports"} />;
    case "products":
      return <Products admin={admin} />;
    case "add":
      return (
        <div className="box max-w-4xl">
          <ProductForm admin={admin} />
        </div>
      );
    case "inventory":
      return <Inventory admin={admin} />;
    case "categories":
      return <Categories admin={admin} />;
    case "orders":
      return <OrderList admin={admin} initial={filter} />;
    case "customers":
      return <Customers admin={admin} />;
    case "coupons":
    case "banners":
      return <Promotions admin={admin} module={section} />;
    case "reviews":
    case "subscribers":
      return <Community admin={admin} module={section} />;
    case "settings":
      return <Settings admin={admin} />;
    default:
      return (
        <a className="link" href="/admin">
          Return to dashboard
        </a>
      );
  }
}
