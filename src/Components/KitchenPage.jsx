import React, { useContext } from "react";
import { CartContext } from "./CartContext";


import K1 from "../assets/k1.jpg";
import K2 from "../assets/k2.jpg";
import K3 from "../assets/k3.jpg";
import K4 from "../assets/k4.jpg";
import K5 from "../assets/k5.jpg";
import K6 from "../assets/k6.jpg";
import K7 from "../assets/k7.jpg";
import K8 from "../assets/k8.jpg";
import K9 from "../assets/k9.jpg";
import K10 from "../assets/k10.jpg";
import K11 from "../assets/k11.jpg";
import K12 from "../assets/k12.jpg";

const kitchen = [
  { id: 1, name: "Philips Air Fryer", price: 7999, mrp: 9999, img: K1, rating: 4.6, offer: "HOT DEAL" },
  { id: 2, name: "Prestige Pressure Cooker", price: 2499, mrp: 3499, img: K2, rating: 4.4, offer: "LIMITED OFFER" },
  { id: 3, name: "Butterfly Mixer Grinder", price: 3499, mrp: 4499, img: K3, rating: 4.5, offer: "SALE" },
  { id: 4, name: "LG Microwave Oven", price: 11999, mrp: 14999, img: K4, rating: 4.7, offer: "BEST DEAL" },
  { id: 5, name: "Kent Water Purifier", price: 8999, mrp: 10999, img: K5, rating: 4.3, offer: "FLASH DEAL" },
  { id: 6, name: "Havells Hand Blender", price: 1799, mrp: 2499, img: K6, rating: 4.2, offer: "SPECIAL OFFER" },
  { id: 7, name: "Panasonic Juicer", price: 3999, mrp: 4999, img: K7, rating: 4.4, offer: "LIMITED DEAL" },
  { id: 8, name: "Tefal Non-Stick Pan", price: 1499, mrp: 1999, img: K8, rating: 4.5, offer: "HOT OFFER" },
  { id: 9, name: "Morphy Richards Kettle", price: 1299, mrp: 1799, img: K9, rating: 4.3, offer: "BIG SALE" },
  { id: 10, name: "Prestige Sandwich Maker", price: 1999, mrp: 2499, img: K10, rating: 4.4, offer: "BEST OFFER" },
  { id: 11, name: "Borosil Glass Set", price: 999, mrp: 1499, img: K11, rating: 4.2, offer: "LIMITED TIME" },
  { id: 12, name: "Crockpot Slow Cooker", price: 3999, mrp: 4999, img: K12, rating: 4.5, offer: "NEW ARRIVAL" },
];

export default function KitchenPage() {
   const { addToCart } = useContext(CartContext);
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Kitchen & Home Appliances</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {kitchen.map((item) => (
          <div
            key={item.id}
            className="bg-white p-3 rounded-lg shadow hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
          >
            <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
              {item.offer}
            </span>

            <img
              src={item.img}
              className="w-full h-28 object-contain mt-2 rounded"
              alt={item.name}
            />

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
