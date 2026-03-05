import CartItem from "./CartItem";

function Cart({ cart, error, onIncrease, onDecrease, onRemove, onClear }) {
  const DISCOUNT_RATE = 0.15;
  const totalBefore = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discountAmount = totalBefore * DISCOUNT_RATE;

  const totalFinal = cart.reduce(
    (sum, item) => sum + item.price * (1 - DISCOUNT_RATE) * item.quantity,
    0,
  );
  return (
    <div className="card p-2 shadow-sm">
      <div className="mt-4">
        <h5 className="mb-1">Cart</h5>
        <div className="fw-bold">
          Merchandise Subtotal:{" "}
          <span className=" text-muted me-2">
            ${totalBefore.toFixed(2)} ({cart.length} items)
          </span>
        </div>

        <div className="fw-bold">
          Discount:{" "}
          <span className=" text-muted me-2">
            ${discountAmount.toFixed(2)}
          </span>
        </div>

        <div className="fw-bold mb-2">
          Cart Total: ${totalFinal.toFixed(2)} ({cart.length} items)
        </div>

        {cart.map((item) => (
          <CartItem
            key={item.id}
            {...item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        ))}
        {cart.length > 0 && (
          <div className="d-flex justify-content-between mt-2">
            {/* Clear */}
            <button className="btn btn-outline-danger btn-sm" onClick={onClear}>
              Clear Cart
            </button>
            {/* checkout*/}
            <button className="btn btn-success btn-sm">
              Checkout (${totalFinal.toFixed(2)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export default Cart;
