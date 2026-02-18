import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  return (
    <div>
      <div className="hero-banner">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Discover Trendy Fashion</h1>
            <p className="hero-subtitle">New arrivals every day - shop the latest styles</p>
          </div>
        </div>
      </div>

      <div className="container mt-5 mb-5">
        <h2 className="section-title mb-4">New In</h2>
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
