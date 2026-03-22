import { useState } from "react";
import API from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    if (!email.endsWith("@gmail.com")) {
  alert("Only Gmail accounts allowed");
  return;
}

    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Registered successfully! Please login.");

      // redirect to login after register
      window.location.href = "/login";
    }  catch (err) {
  console.log(err.response.data);
  alert(err.response?.data?.msg || "Registration failed");
}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-gray-800 p-6 rounded-xl w-80 space-y-4 shadow-lg">

        <h2 className="text-2xl font-bold text-center">
          Create Account 
        </h2>

        <input
          className="w-full p-2 rounded bg-gray-700 outline-none"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          onClick={handleRegister}
          className="w-full bg-green-500 p-2 rounded hover:bg-green-600 transition"
        >
          Register
        </button>

        {/* navigation back to login */}
        <p className="text-sm text-center text-gray-400">
          Already have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer hover:underline"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;