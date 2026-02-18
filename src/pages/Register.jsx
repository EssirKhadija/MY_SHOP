function Register() {
  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold">Register</h2>

      <div className="card p-4 shadow-sm mx-auto" style={{maxWidth: "400px"}}>
        <input className="form-control mb-3" placeholder="Name" />
        <input className="form-control mb-3" placeholder="Email" />
        <input type="password" className="form-control mb-3" placeholder="Password" />

        <button className="btn btn-primary w-100">Create Account</button>
      </div>
    </div>
  );
}

export default Register;
