import React, { useContext } from "react";
import { CartContext } from "./CartContext";

import E1 from "../assets/e1.jpg";
import E2 from "../assets/e2.jpg";
import E3 from "../assets/e3.jpg";
import E4 from "../assets/e4.jpg";
import E5 from "../assets/e5.jpg";
import E6 from "../assets/e6.jpg";
import E7 from "../assets/e7.jpg";
import E8 from "../assets/e8.jpg";
import E9 from "../assets/e9.jpg";
import E10 from "../assets/e10.jpg";
import E11 from "../assets/e11.jpg";
import E12 from "../assets/e12.jpg";

const electronics = [
  { id: 1, name: "Sony Wireless Headphones", price: 1999, mrp: 3499, img: E1, rating: 4.5, offer: "LIMITED DEAL" },
  { id: 2, name: "Samsung Power Bank 20000mAh", price: 1299, mrp: 2099, img: E2, rating: 4.3, offer: "HOT SALE" },
  { id: 3, name: "Logitech Wireless Mouse", price: 699, mrp: 999, img: E3, rating: 4.2, offer: "BEST DEAL" },
  { id: 4, name: "Boat Airdopes 161", price: 899, mrp: 1499, img: E4, rating: 4.1, offer: "FLASH DEAL" },
  { id: 5, name: "Noise Smartwatch", price: 1499, mrp: 2899, img: E5, rating: 4.6, offer: "LIMITED OFFER" },
  { id: 6, name: "HP Wired Keyboard", price: 799, mrp: 1299, img: E6, rating: 4.3, offer: "SPECIAL DEAL" },
  { id: 7, name: "Canon DSLR Camera", price: 35999, mrp: 49999, img: E7, rating: 4.7, offer: "MEGA DEAL" },
  { id: 8, name: "JBL Bluetooth Speaker", price: 2499, mrp: 3999, img: E8, rating: 4.5, offer: "SALE" },
  { id: 9, name: "Mi Smart LED Bulb", price: 499, mrp: 999, img: E9, rating: 4.4, offer: "BEST OFFER" },
  { id: 10, name: "Dell Wireless Keyboard + Mouse", price: 1499, mrp: 2499, img: E10, rating: 4.3, offer: "BIG DEAL" },
  { id: 11, name: "Lenovo External Hard Disk 1TB", price: 3499, mrp: 4999, img: E11, rating: 4.4, offer: "LIMITED TIME" },
  { id: 12, name: "WiFi Smart Security Camera", price: 1699, mrp: 2999, img: E12, rating: 4.5, offer: "HOT DEAL" },
];

export default function ElectronicsPage() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Electronics & Gadgets</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {electronics.map((item) => (
          <div
            key={item.id}
            className="bg-white p-3 rounded-lg shadow hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
          >
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
              {item.offer}
            </span>

            <img src={item.img} className="w-full h-28 object-contain mt-2 rounded" alt={item.name} />

            <h3 className="mt-1 font-medium text-sm">{item.name}</h3>

            <p className="text-yellow-600 font-semibold text-xs mt-1">
              ⭐ {item.rating} / 5
            </p>

            <div className="flex items-center gap-1 mt-1">
              <p className="text-orange-600 text-base font-bold">₹{item.price}</p>
              <p className="line-through text-gray-400 text-xs">₹{item.mrp}</p>
            </div>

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
