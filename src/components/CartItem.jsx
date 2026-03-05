import { useState } from "react";

function CartItem({
  id,
  name,
  price,
  quantity,
  stock,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const [error, setError] = useState("");
  const DISCOUNT_RATE = 0.15;
  const discountedPrice = price * (1 - DISCOUNT_RATE);

  const handleIncrease = () => {
    if (quantity >= stock) {
      setError(`Cannot add more than stock (${stock})`);
      return;
    }
    setError("");
    onIncrease(id, stock);
  };

  const handleDecrease = () => {
    setError("");
    onDecrease(id);
  };

  return (
    <div className="border rounded p-2 mb-2">
      <strong>{name}</strong>
      <div className="text-muted">${price} each</div>

      <div className="d-flex align-items-center gap-2 mt-2">
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={handleDecrease}
        >
          -
        </button>
        <span
          className="px-3 py-1 border rounded text-center"
          style={{ minWidth: "40px" }}
        >
          {quantity}
        </span>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={handleIncrease}
        >
          +
        </button>
        <span className="ms-2 text-muted small">Stock: {stock}</span>
      </div>

      {error && (
        <div className="alert alert-warning py-1 px-2 mt-2 mb-1">{error}</div>
      )}
      <div className="text-muted">
        <span className="text-decoration-line-through me-2">
          ${price.toFixed(2)}
        </span>
        <strong className="text-danger">
          ${discountedPrice.toFixed(2)} each
        </strong>
      </div>
      <div className="d-flex justify-content-between mt-1">
        <span>Subtotal:</span>
        <strong>${(discountedPrice * quantity).toFixed(2)}</strong>
      </div>
      <div className="d-flex justify-content-end">
        <button
          className="btn btn-link text-danger p-0 mt-1"
          onClick={() => onRemove(id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
