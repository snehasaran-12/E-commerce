import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      alert(`Welcome, ${user.name}!`);
      navigate("/"); 
    } else {
      alert("Invalid email/phone or password");
    }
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

        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Sign In</h1>

        <form onSubmit={handleSignIn}>
          <input
            type="text"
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
            Sign In
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center">
          New customer?{" "}
          <Link
            to="/create-account"
            className="text-purple-600 hover:underline font-medium"
          >
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
}
