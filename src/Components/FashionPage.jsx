import React, { useContext } from "react";
import { CartContext } from "./CartContext";

import F1 from "../assets/f1.jpg";
import F2 from "../assets/f2.jpg";
import F3 from "../assets/f3.jpg";
import F4 from "../assets/f4.jpg";
import F5 from "../assets/f5.jpg";
import F6 from "../assets/f6.jpg";
import F7 from "../assets/f7.jpg";
import F8 from "../assets/f8.jpg";
import F9 from "../assets/f9.jpg";
import F10 from "../assets/f10.jpg";
import F11 from "../assets/f11.jpg";
import F12 from "../assets/f12.jpg";

const fashion = [
  { id: 1, name: "Men Cotton T-Shirt", price: 599, mrp: 999, img: F1, rating: 4.2, offer: "BEST DEAL" },
  { id: 2, name: "Women Stylish Kurti", price: 899, mrp: 1499, img: F2, rating: 4.4, offer: "LIMITED OFFER" },
  { id: 3, name: "Men Casual Shoes", price: 1499, mrp: 2499, img: F3, rating: 4.3, offer: "SALE" },
  { id: 4, name: "Women's Jeans", price: 1199, mrp: 1999, img: F4, rating: 4.5, offer: "HOT SALE" },
  { id: 5, name: "Men Formal Shirt", price: 799, mrp: 1299, img: F5, rating: 4.1, offer: "SUPER DEAL" },
  { id: 6, name: "Women Sandals", price: 999, mrp: 1799, img: F6, rating: 4.4, offer: "BIG OFFER" },
  { id: 7, name: "Men Hooded Jacket", price: 1599, mrp: 2799, img: F7, rating: 4.6, offer: "LIMITED DEAL" },
  { id: 8, name: "Women Party Dress", price: 1999, mrp: 3299, img: F8, rating: 4.5, offer: "SPECIAL DEAL" },
  { id: 9, name: "Men Stylish Watch", price: 1299, mrp: 1999, img: F9, rating: 4.7, offer: "FLASH DEAL" },
  { id: 10, name: "Women Handbag", price: 1799, mrp: 2499, img: F10, rating: 4.6, offer: "SALE" },
  { id: 11, name: "Kids Wear Combo", price: 999, mrp: 1499, img: F11, rating: 4.3, offer: "BEST OFFER" },
  { id: 12, name: "Sports Shoes Unisex", price: 1599, mrp: 2499, img: F12, rating: 4.4, offer: "HOT DEAL" },
];

export default function FashionPage() {
   const { addToCart } = useContext(CartContext);
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Fashion & Clothing</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {fashion.map((item) => (
          <div
            key={item.id}
            className="bg-white p-3 rounded-lg shadow hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
          >

            {/* Offer Badge */}
            <span className="bg-pink-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
              {item.offer}
            </span>

            {/* Product Image */}
            <img
              src={item.img}
              className="w-full h-28 object-contain mt-2 rounded"
              alt={item.name}
            />

            {/* Product Name */}
            <h3 className="mt-1 font-medium text-sm">{item.name}</h3>

            {/* Rating */}
            <p className="text-yellow-600 font-semibold text-xs mt-1">
              ⭐ {item.rating} / 5
            </p>

            {/* Price & MRP */}
            <div className="flex items-center gap-1 mt-1">
              <p className="text-orange-600 text-base font-bold">₹{item.price}</p>
              <p className="line-through text-gray-400 text-xs">₹{item.mrp}</p>
            </div>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(item)}
              className="bg-yellow-400 text-black px-4 py-1 mt-2 rounded-full text-sm font-semibold hover:bg-yellow-500 transition"
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}
