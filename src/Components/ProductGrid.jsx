import React from "react";

export default function ProductGrid({ products }) {
  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded shadow p-4 flex flex-col items-center hover:scale-105 transform transition"
        >
          <img
            src={item.img}
            alt={item.name}
            className="w-40 h-40 object-cover mb-2"
          />
          <h2 className="text-sm font-semibold text-center">{item.name}</h2>
          <p className="text-orange-500 font-bold mt-1">{item.price}</p>
          <button className="mt-2 px-4 py-1 bg-yellow-400 hover:bg-yellow-500 rounded text-black font-semibold text-sm">
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
}
