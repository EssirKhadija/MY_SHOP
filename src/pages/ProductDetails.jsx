import "./ProductDetails.css";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();

  return (
    <div className="product-details-container">
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-6">
            <div className="product-image-container">
              <img src={product.image} className="product-detail-image img-fluid" alt={product.name} />
            </div>
          </div>

          <div className="col-md-6">
            <div className="product-info">
              <span className="badge-new">NEW ARRIVAL</span>
              <h2 className="product-detail-title">{product.name}</h2>
              
              <div className="product-rating-detail">
                <span className="stars">★★★★★</span>
                <span className="reviews">(245 reviews)</span>
              </div>

              <div className="price-section">
                <span className="current-price">${product.price}</span>
                <span className="original-price">${(product.price * 1.3).toFixed(2)}</span>
                <span className="discount-badge">-23%</span>
              </div>

              <p className="product-description">
                Premium quality product with modern design. Trendy and comfortable for everyday wear. Limited stock available!
              </p>

              <div className="product-options">
                <div className="size-section">
                  <label>Size</label>
                  <div className="size-options">
                    <button className="size-btn active">XS</button>
                    <button className="size-btn">S</button>
                    <button className="size-btn">M</button>
                    <button className="size-btn">L</button>
                    <button className="size-btn">XL</button>
                  </div>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn btn-primary btn-lg" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
                <button className="btn btn-outline-dark btn-lg">
                  ❤ Save
                </button>
              </div>

              <div className="shipping-info">
                <div className="info-row">
                  <span>✓ FREE Shipping on orders over $50</span>
                </div>
                <div className="info-row">
                  <span>✓ 30-Day Returns</span>
                </div>
                <div className="info-row">
                  <span>✓ Secure Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
