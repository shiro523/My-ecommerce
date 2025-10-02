export default function ProductDetail({ product, close, addToCart }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>
          <b>Brand:</b> {product.brand}
        </p>
        <p>
          <b>Category:</b> {product.category}
        </p>
        <p>
          <b>Rating:</b> ⭐ {product.rating}
        </p>
        <h3>${product.price}</h3>

        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <button onClick={close} className="close-btn">
          Close
        </button>
      </div>
    </div>
  );
}
