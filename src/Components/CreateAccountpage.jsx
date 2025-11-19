import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateAccountPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleCreateAccount = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find((user) => user.email === email);
    if (exists) {
      alert("User already exists!");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully!");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-pink-200 to-yellow-100 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-sm transform transition-all duration-500 hover:scale-105">
        
        {/* Back to Home */}
        <div className="mb-4">
          <Link
            to="/"
            className="text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Create Account</h1>

        <form onSubmit={handleCreateAccount}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-300"
          />
          <input
            type="email"
            placeholder="Email or Phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-300"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-300"
          />

          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-3 rounded-xl font-semibold hover:bg-purple-600 transition duration-300 shadow-md hover:shadow-lg mb-4"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
