function ProductItem({ name, price, stock, description, onAdd }) {
  const DISCOUNT_RATE = 0.15;
  const discountedPrice = price * (1 - DISCOUNT_RATE);
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{name}</h6>
        <p className="text-muted small">{description}</p>

        <div className="mt-auto">
          <div className="d-flex justify-content-between">
            <div>
              <span className="text-decoration-line-through text-muted me-2">
                ${price.toFixed(2)}
              </span>
              <strong className="text-danger">
                ${discountedPrice.toFixed(2)}
              </strong>
            </div>
            <span className="text-muted">Stock: {stock}</span>
          </div>
          <button className="btn btn-primary w-100 mt-2" onClick={onAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
