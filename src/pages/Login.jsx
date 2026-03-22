import { useState } from "react";
import API from "../services/api";
import jwtDecode from "jwt-decode"; // ✅ Correct import

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });
      const token = res.data.token;

      // Save token
      localStorage.setItem("token", token);

      // Decode token to get role (if your JWT has role)
      const decoded = jwtDecode(token);
      if (decoded.role) localStorage.setItem("role", decoded.role);

      // Redirect to dashboard
      window.location.href = "/";
    } catch (err) {
      console.log(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-gray-800 p-6 rounded-xl w-80 space-y-4 shadow-lg">
        <h2 className="text-2xl font-bold text-center">Welcome Back 👋</h2>

        <input
          className="w-full p-2 rounded bg-gray-700 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 rounded bg-gray-700 outline-none"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 p-2 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer hover:underline"
            onClick={() => (window.location.href = "/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;