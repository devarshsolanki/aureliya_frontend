import { useEffect } from "react";
import { PageSkeleton } from "../components/ui/SkeletonLoader";
import { CustomerLayout } from "../layouts/CustomerLayout";
import { HomePage } from "../screens/customer/HomePage";
import { useStore } from "../hooks/useStore";
import { StoreLoading } from "../components/ui/StoreLoading";
import { QuickView } from "../components/products/QuickView";
import { Toast } from "../components/ui/Toast";
import dynamic from "next/dynamic";
const InformationPage = dynamic(
  () =>
    import("../screens/customer/InformationPage").then(
      (module) => module.InformationPage,
    ),
  { loading: () => <PageSkeleton /> },
);
const ShopPage = dynamic(
  () =>
    import("../screens/customer/ShopPage").then((module) => module.ShopPage),
  { loading: () => <PageSkeleton /> },
);
const ProductPage = dynamic(
  () =>
    import("../screens/customer/ProductPage").then(
      (module) => module.ProductPage,
    ),
  { loading: () => <PageSkeleton /> },
);
const Checkout = dynamic(
  () =>
    import("../screens/customer/CheckoutPage").then(
      (module) => module.Checkout,
    ),
  { loading: () => <PageSkeleton /> },
);
const Account = dynamic(
  () =>
    import("../screens/customer/AccountPage").then((module) => module.Account),
  { loading: () => <PageSkeleton /> },
);
const AdminLayout = dynamic(
  () => import("../layouts/AdminLayout").then((module) => module.AdminLayout),
  { loading: () => <PageSkeleton /> },
);
export default function Store() {
  const { ctx, message, retry, quickProduct, setQuickProduct, router } =
    useStore();
  let redirect = "";
  if (ctx?.path === "admin" && !ctx.busy) {
    const user = ctx.store.user;
    if (!user) redirect = "/login";
    else if (!user.admin) redirect = "/account";
    else if (ctx.slug === "login") redirect = "/admin/dashboard";
  }
  useEffect(() => {
    if (redirect) void router.replace(redirect);
  }, [router, redirect]);
  if (!ctx) return <StoreLoading message={message} retry={retry} />;
  const { path, slug, store, params, cart, busy } = ctx;
  function page() {
    switch (path) {
      case "":
        return <HomePage ctx={ctx} />;
      case "shop":
        return <ShopPage ctx={ctx} />;
      case "products":
        return (
          <ProductPage
            ctx={ctx}
            product={store.products.find((x) => x.id === slug)}
          />
        );
      case "cart":
      case "checkout":
        if (path === "cart" || store.user)
          return <Checkout ctx={ctx} checkout={path === "checkout"} />;
      // Guests sign in before continuing to checkout.
      case "login":
      case "account":
      case "orders":
      case "order-success":
        return <Account key={router.asPath.split("#")[0]} ctx={ctx} />;
      case "admin":
        if (!store.user?.admin || slug === "login") return <PageSkeleton />;
        return <AdminLayout ctx={ctx} />;
      default: {
        return <InformationPage path={path} store={store} />;
      }
    }
  }
  return (
    <>
      {path === "admin" ? (
        page()
      ) : (
        <CustomerLayout
          store={store}
          cart={cart}
          path={path}
          category={params.get("cat")}
          hash={router.asPath.split("#")[1]}
        >
          {page()}
        </CustomerLayout>
      )}
      {quickProduct && (
        <QuickView
          quickProduct={quickProduct}
          setQuickProduct={setQuickProduct}
          ctx={ctx}
          message={message}
        />
      )}
      {!quickProduct && (busy || message) && (
        <Toast busy={busy} message={message} />
      )}
    </>
  );
}
