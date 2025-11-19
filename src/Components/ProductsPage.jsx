import React from "react";

// ---- IMPORT IMAGES ----
import P1 from "../assets/m1.jpg";
import P2 from "../assets/m2.jpg";
import P3 from "../assets/m3.jpg";
import P4 from "../assets/m4.jpg";

export default function ProductsPage() {
  const products = [
    { id: 1, name: "Smartphone", price: "₹12,999", img: P1 },
    { id: 2, name: "Wireless Earbuds", price: "₹1,499", img: P2 },
    { id: 3, name: "Laptop", price: "₹46,999", img: P3 },
    { id: 4, name: "Smartwatch", price: "₹2,999", img: P4 },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white p-3 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h2 className="mt-3 font-semibold">{item.name}</h2>
            <p className="text-green-600 font-bold">{item.price}</p>
            <button className="w-full mt-2 bg-yellow-400 hover:bg-yellow-500 px-3 py-2 rounded-lg text-sm font-medium">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
