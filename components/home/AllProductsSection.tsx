import { PageSkeleton } from "../ui/SkeletonLoader";
import dynamic from "next/dynamic";
const ShopPage = dynamic(
  () =>
    import("../../screens/customer/ShopPage").then((module) => module.ShopPage),
  { loading: () => <PageSkeleton /> },
);
export function AllProductsSection({ ctx }) {
  return (
    <section
      className="bg-surface-container-low border-y border-outline-variant py-12"
      id="all-products"
    >
      <ShopPage home ctx={ctx} />
    </section>
  );
}
