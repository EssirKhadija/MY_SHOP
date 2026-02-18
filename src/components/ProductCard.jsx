import "./ProductCard.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card-wrapper">
      <div className="card product-card h-100">
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={product.image} className="product-img" alt={product.name} />
          <span className="product-badge">NEW</span>
        </div>

        <div className="card-body">
          <div className="product-rating">★★★★★ (128)</div>
          <h5 className="product-name">{product.name}</h5>
          
          <div className="mb-3">
            <span className="product-price">${product.price}</span>
            <span className="product-original-price">${(product.price * 1.3).toFixed(2)}</span>
          </div>

          <div className="product-actions">
            <Link to={`/product/${product.id}`} className="btn btn-outline-dark btn-sm">
              View
            </Link>

            <button
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(product)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
