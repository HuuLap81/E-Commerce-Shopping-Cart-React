import ProductItem from "./ProductItem";

function ProductList({ products, discountRate, onAdd }) {
  return (
    <>
      <h4 className="mb-3">Products</h4>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-6 mb-3" key={p.id}>
            <ProductItem
              name={p.name}
              price={p.price}
              discount={discountRate}
              stock={p.stock}
              description={p.description}
              onAdd={() => onAdd(p)}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;
