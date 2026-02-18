import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import DarkModeToggle from "./DarkModeToggle";
import "./Navbar.css";

function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-shein sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <span style={{ color: '#ff1461' }}>MY</span>
          <span style={{ color: '#666', marginLeft: '4px' }}>Store</span>
        </Link>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">New In</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/">Best Sellers</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link position-relative cart-link" to="/cart">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.352l.798 3.194.814 2.043A2 2 0 0 0 7.58 6h3.84a2 2 0 0 0 1.915-1.311l1.853-4.625A.5.5 0 0 1 15.5 1H2.17l-.305-1.52A.5.5 0 0 0 1.5 0zM0 8a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm10 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/>
                </svg>
                {cart.length > 0 && (
                  <span className="badge badge-cart">
                    {cart.length}
                  </span>
                )}
              </Link>
            </li>
            <li className="nav-item ms-2">
              <DarkModeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
