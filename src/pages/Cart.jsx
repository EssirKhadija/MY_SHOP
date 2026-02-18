import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container mt-5 mb-5">
      <h2 className="fw-bold mb-4">🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h5>{item.name}</h5>
                    <p className="cart-item-price">${item.price}</p>
                  </div>
                  <div className="cart-item-qty">
                    <button className="btn btn-sm btn-outline-dark" onClick={() => decreaseQty(item.id)}>-</button>
                    <span className="qty-display">{item.qty}</span>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                  <div className="cart-item-total">
                    <p className="fw-bold">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="col-lg-4">
            <div className="order-summary">
              <h4>Order Summary</h4>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <hr />
              <div className="summary-row total-row">
                <span>Total</span>
                <span className="total-price">${(total * 1.1).toFixed(2)}</span>
              </div>
              <Link to="/checkout" className="btn btn-primary w-100 mt-4">
                Proceed to Checkout
              </Link>
              <Link to="/" className="btn btn-outline-dark w-100 mt-2">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
