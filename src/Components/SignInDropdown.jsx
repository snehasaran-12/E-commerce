// src/Components/SignInDropdown.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function SignInDropdown() {
  return (
    <div className="w-64 bg-white text-black rounded shadow-xl p-4">
      <Link
        to="/signin"
        className="w-full block bg-yellow-400 py-2 rounded font-semibold text-center hover:bg-yellow-500 transition duration-300"
      >
        Sign In
      </Link>

      <p className="mt-3 text-sm text-gray-700">New customer?</p>
      <Link
        to="/create-account"
        className="text-blue-600 text-sm hover:underline"
      >
        Start here.
      </Link>

      <hr className="my-3" />
      <p className="font-bold mb-2">Your Lists</p>
      <ul className="space-y-1 text-sm">
        <li>
          <Link to="/create-list" className="hover:underline">Create a List</Link>
        </li>
        <li>
          <Link to="/wishlist" className="hover:underline">Wishlist</Link>
        </li>
      </ul>

      <hr className="my-3" />
      <p className="font-bold mb-2">Your Account</p>
      <ul className="space-y-1 text-sm">
        <li>
          <Link to="/account" className="hover:underline">Account</Link>
        </li>
        <li>
          <Link to="/orders" className="hover:underline">Orders</Link>
        </li>
        <li>
          <Link to="/recommendations" className="hover:underline">Recommendations</Link>
        </li>
      </ul>
    </div>
  );
}
