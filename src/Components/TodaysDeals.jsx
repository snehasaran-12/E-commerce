
import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";

import Deal1 from "../assets/deal1.jpg";
import Deal2 from "../assets/deal2.jpg";
import Deal3 from "../assets/deal3.jpg";
import Deal4 from "../assets/deal4.jpg";
import Deal5 from "../assets/deal5.jpg";
import Deal6 from "../assets/deal6.jpg";
import Deal7 from "../assets/deal7.jpg";
import Deal8 from "../assets/deal8.jpg";
import Deal9 from "../assets/deal9.jpg";
import Deal10 from "../assets/deal10.jpg";
import Deal11 from "../assets/deals11.jpg";
import Deal12 from "../assets/deal12.jpg";
import Deal13 from "../assets/deal13.jpg";
import Deal14 from "../assets/deal14.jpg";
import Deal15 from "../assets/deal15.jpg";
import Deal16 from "../assets/deal16.jpg";

const deals = [
  { id: 1, name: "Smartphone XYZ", price: 22299, mrp: 399, offer: "25% OFF", img: Deal1, colors: ["Black", "Blue", "White"], rating: 4.5 },
  { id: 2, name: "Headphones ABC", price: 1999, mrp: 149, offer: "33% OFF", img: Deal2, colors: ["Black", "Gray"], rating: 4.2 },
  { id: 3, name: 'Smart TV 55"', price: 45599, mrp: 799, offer: "25% OFF", img: Deal3, colors: ["Black"], rating: 4.6 },
  { id: 4, name: "Laptop Pro 14", price: 69999, mrp: 1299, offer: "23% OFF", img: Deal4, colors: ["Silver", "Space Gray"], rating: 4.7 },
  { id: 5, name: "OnePlus 15", price: 72000, mrp: 75000, offer: "4% OFF", img: Deal5, colors: ["Black", "Silver"], rating: 4.4 },
  { id: 6, name: "OnePlus Nord CE 5", price: 24998, mrp: 26999, offer: "8% OFF", img: Deal6, colors: ["Blue", "Black"], rating: 4.3 },
  { id: 7, name: "Samsung 108cm TV", price: 22490, mrp: 24990, offer: "10% OFF", img: Deal7, colors: ["Black"], rating: 4.5 },
  { id: 8, name: "Vivo X200 FE 5G", price: 59998, mrp: 64999, offer: "8% OFF", img: Deal8, colors: ["Blue", "White"], rating: 4.6 },
  { id: 9, name: "OnePlus Buds 4 TWS", price: 5999, mrp: 6999, offer: "14% OFF", img: Deal9, colors: ["White", "Black", "Green"], rating: 4.4 },
  { id: 10, name: "HP 15 13th Gen i5", price: 52490, mrp: 54999, offer: "5% OFF", img: Deal10, colors: ["Silver", "Gray"], rating: 4.3 },
  { id: 11, name: "Insta360 X3 Camera", price: 25990, mrp: 29990, offer: "13% OFF", img: Deal11, colors: ["Black"], rating: 4.8 },
  { id: 12, name: "JBL PartyBox 110", price: 22999, mrp: 25999, offer: "12% OFF", img: Deal12, colors: ["Black"], rating: 4.7 },
  { id: 13, name: "Canon EOS M50", price: 39999, mrp: 44999, offer: "11% OFF", img: Deal13, colors: ["Black", "White"], rating: 4.6 },
  { id: 14, name: "Apple Watch Series 9", price: 39990, mrp: 44990, offer: "11% OFF", img: Deal14, colors: ["Black", "Pink", "White"], rating: 4.8 },
  { id: 15, name: "Sony WH-1000XM5", price: 24990, mrp: 29990, offer: "17% OFF", img: Deal15, colors: ["Black", "Silver"], rating: 4.9 },
  { id: 16, name: "Samsung Galaxy Tab S9", price: 49990, mrp: 54990, offer: "9% OFF", img: Deal16, colors: ["Gray", "Beige"], rating: 4.7 },
];

export default function TodaysDeals() {
  const [openId, setOpenId] = useState(null);
  const { addToCart } = useContext(CartContext);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400 animate-pulse">★</span>);
    }
    if (halfStar) stars.push(<span key="half" className="text-yellow-400 animate-pulse">☆</span>);
    return stars;
  };

  return (
    <div className="w-full p-6 bg-gradient-to-b from-gray-100 to-gray-50 min-h-screen">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 text-center">🔥 Today's Hot Deals</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 relative overflow-hidden group"
          >
          
            <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-full z-10">
              {deal.offer}
            </span>

          
            <button
              onClick={() => setOpenId(openId === deal.id ? null : deal.id)}
              className="absolute top-3 right-3 bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10"
            >
              {openId === deal.id ? "−" : "+"}
            </button>

            <div className="p-4 flex flex-col items-center">
              <div className="h-40 w-full flex items-center justify-center overflow-hidden rounded-2xl bg-gray-50">
                <img src={deal.img} alt={deal.name} className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-500" />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-gray-800 truncate w-full text-center">{deal.name}</h3>
              <div className="flex gap-2 items-center mt-1">
                <p className="text-orange-600 font-bold text-lg">₹{deal.price}</p>
                <p className="line-through text-gray-400 text-sm">₹{deal.mrp}</p>
              </div>
              <div className="mt-1 text-yellow-500 text-sm">{renderStars(deal.rating)}</div>

              <button
                onClick={() => addToCart(deal)}
                className="mt-3 w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-full font-semibold transition relative overflow-hidden group"
              >
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition duration-300"></span>
                Add to Cart
              </button>

            
              {openId === deal.id && (
                <div className="mt-3 w-full border-t pt-2 text-sm text-gray-700 animate-fade-in">
                  <p className="font-medium">Available Colors:</p>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {deal.colors.map((color, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-200 rounded text-xs">{color}</span>
                    ))}
                  </div>
                  <p className="mt-2 font-medium">⭐ Rating: {deal.rating} / 5</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
