import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [secret, setSecret] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!secret) return;

    localStorage.setItem("adminSecret", secret);
    navigate("/admin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4 text-center">
          Admin Login
        </h2>

        <input
          type="password"
          placeholder="Enter admin secret"
          className="w-full border p-3 rounded mb-4"
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-slate-900 text-white py-3 rounded font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
