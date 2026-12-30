import { ProductCard } from "./ProductCard";
export function ProductGrid({
  products,
  ctx,
  shop = false,
  id = undefined,
  className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch",
}) {
  return (
    <div className={className} id={id}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} ctx={ctx} shop={shop} />
      ))}
    </div>
  );
}
