import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  addToCart,
  setSelectedProduct,
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          setSelectedProduct={setSelectedProduct}
        />
      ))}
    </div>
  );
}
