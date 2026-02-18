function Checkout() {
  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Checkout</h2>

      <div className="card p-4 shadow-sm">
        <input className="form-control mb-3" placeholder="Full Name" />
        <input className="form-control mb-3" placeholder="Email" />
        <input className="form-control mb-3" placeholder="Address" />
        <input className="form-control mb-3" placeholder="City" />

        <button className="btn btn-primary w-100">
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;
