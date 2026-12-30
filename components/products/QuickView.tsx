import { imageSrc } from "../../utils/format";
import { Modal } from "../ui/Modal";
import { CartButton } from "../cart/CartButton";
export function QuickView({ quickProduct, setQuickProduct, ctx, message }) {
  return (
    <Modal close={() => setQuickProduct(null)}>
      <h2>{quickProduct.name}</h2>
      <img
        className="w-full max-h-64 object-cover"
        src={imageSrc(quickProduct.images[0])}
        alt={quickProduct.name}
        decoding="async"
      />
      <p>{quickProduct.description}</p>
      <a className="link" href={"/products/" + quickProduct.id}>
        View Full Details
      </a>{" "}
      <CartButton
        ctx={ctx}
        product={quickProduct}
        key={quickProduct.id}
        onAdded={() =>
          setQuickProduct((current) =>
            current === quickProduct ? null : current,
          )
        }
      >
        Add to Cart
      </CartButton>
      {message && <p role="status">{message}</p>}
    </Modal>
  );
}
