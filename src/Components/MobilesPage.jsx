import React, { useContext } from "react";
import { CartContext } from "./CartContext";


import M1 from "../assets/m1.jpg";
import M2 from "../assets/m2.jpg";
import M3 from "../assets/m3.jpg";
import M4 from "../assets/m4.jpg";
import M5 from "../assets/m5.jpg";
import M6 from "../assets/m6.jpg";
import M7 from "../assets/m7.jpg";
import M8 from "../assets/m8.jpg";
import M9 from "../assets/m9.jpg";
import M10 from "../assets/m10.jpg";
import M11 from "../assets/m11.jpg";
import M12 from "../assets/m12.jpg";

const mobiles = [
  { id: 1, name: "iPhone 15 Pro", price: 129999, mrp: 139999, img: M1, rating: 4.8, offer: "NEW" },
  { id: 2, name: "Samsung Galaxy S23", price: 89999, mrp: 99999, img: M2, rating: 4.7, offer: "HOT SALE" },
  { id: 3, name: "OnePlus 11", price: 49999, mrp: 54999, img: M3, rating: 4.6, offer: "LIMITED OFFER" },
  { id: 4, name: "Redmi Note 13 Pro", price: 20999, mrp: 23999, img: M4, rating: 4.5, offer: "BEST DEAL" },
  { id: 5, name: "Realme GT Neo", price: 24999, mrp: 27999, img: M5, rating: 4.4, offer: "SALE" },
  { id: 6, name: "Google Pixel 8", price: 69999, mrp: 74999, img: M6, rating: 4.7, offer: "SPECIAL" },
  { id: 7, name: "Vivo V30", price: 22999, mrp: 25999, img: M7, rating: 4.3, offer: "LIMITED DEAL" },
  { id: 8, name: "Oppo Reno 11", price: 23999, mrp: 26999, img: M8, rating: 4.5, offer: "HOT OFFER" },
  { id: 9, name: "iQOO Z7", price: 19999, mrp: 22999, img: M9, rating: 4.4, offer: "FLASH SALE" },
  { id: 10, name: "Motorola Edge 40", price: 27999, mrp: 30999, img: M10, rating: 4.3, offer: "BEST OFFER" },
  { id: 11, name: "Samsung A54", price: 25999, mrp: 28999, img: M11, rating: 4.5, offer: "LIMITED TIME" },
  { id: 12, name: "Nokia G60", price: 14999, mrp: 17999, img: M12, rating: 4.2, offer: "NEW ARRIVAL" },
];

export default function MobilesPage() {
  const { addToCart } = useContext(CartContext);
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Mobiles & Accessories</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {mobiles.map((item) => (
          <div
            key={item.id}
            className="bg-white p-3 rounded-lg shadow hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
          >
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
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
