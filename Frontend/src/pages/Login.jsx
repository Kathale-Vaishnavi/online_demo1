
import React, { useState } from "react";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        login(data.user);
        navigate("/home");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 to-gray-900 text-white px-4">
      <h1 className="text-4xl font-extrabold mb-8 text-center">
        Student Attendance Management System
      </h1>

      <div className="bg-[#0f172a] p-10 rounded-2xl shadow-lg w-full max-w-xl">
        <div className="flex justify-center mb-6">
          <FaUser className="text-purple-400 text-5xl" />
        </div>

        <form onSubmit={handleLogin} className="space-y-6 text-lg">
          <div className="flex items-center bg-white text-black rounded px-4 py-3">
            <FaEnvelope className="mr-3 text-purple-500 text-xl" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="bg-transparent focus:outline-none w-full text-lg"
              required
            />
          </div>

          <div className="flex items-center bg-white text-black rounded px-4 py-3">
            <FaLock className="mr-3 text-purple-500 text-xl" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=""
              className="bg-transparent focus:outline-none w-full text-lg"
              required
            />
          </div>

          <div className="flex items-center text-base">
            <input type="checkbox" id="remember" className="mr-2 w-5 h-5" />
            <label htmlFor="remember">Remember me</label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 text-lg font-semibold rounded"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;