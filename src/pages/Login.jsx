function Login() {
  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold">Login</h2>

      <div className="card p-4 shadow-sm mx-auto" style={{maxWidth: "400px"}}>
        <input className="form-control mb-3" placeholder="Email" />
        <input type="password" className="form-control mb-3" placeholder="Password" />

        <button className="btn btn-dark w-100">Login</button>
      </div>
    </div>
  );
}

export default Login;
