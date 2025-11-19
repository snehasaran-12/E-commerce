// HomePage.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";


import Banner from "../assets/what1.jpg";
import Mobile1 from "../assets/mobiles1.jpg";
import Mobile2 from "../assets/mobiles2.jpg";
import Mobile3 from "../assets/mobiles3.jpg";
import Mobile4 from "../assets/mobiles4.jpg";
import Mobile5 from "../assets/mobiles5.jpg";
import Mobile6 from "../assets/mobiles6.jpg";
import Fashion1 from "../assets/fashion1.jpg";
import Fashion2 from "../assets/fashion2.jpg";
import Fashion3 from "../assets/fashion3.jpg";
import Fashion4 from "../assets/fashion4.jpg";
import Fashion5 from "../assets/fashion5.jpg";
import Fashion6 from "../assets/fashion6.jpg";
import Elec1 from "../assets/electronics1.jpg";
import Elec2 from "../assets/electronics2.jpg";
import Elec3 from "../assets/electronics3.jpg";
import Elec4 from "../assets/electronics4.jpg";
import Elec5 from "../assets/electronics5.jpg";
import Elec6 from "../assets/electronics6.jpg";

export default function HomePage() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const categories = [
    { name: "Mobiles & Accessories", path: "/mobiles", color: "from-blue-50 to-blue-100" },
    { name: "Fashion Deals", path: "/fashion", color: "from-pink-50 to-pink-100" },
    { name: "Electronics", path: "/electronics", color: "from-green-50 to-green-100" },
  ];

  const categoryProducts = {
    "Mobiles & Accessories": [
      { name: "Samsung Galaxy S9", price: 59999, rating: 4.5, img: Mobile1, offer: "15% OFF" },
      { name: "iPhone 16", price: 64999, rating: 4.4, img: Mobile2, offer: "10% OFF" },
      { name: "iPhone 15 Pro", price: 79999, rating: 4.3, img: Mobile3, offer: "5% OFF" },
      { name: "iPhone 16 Pro", price: 117999, rating: 4.2, img: Mobile4, offer: "20% OFF" },
      { name: "iPhone 15", price: 122999, rating: 4.1, img: Mobile5, offer: "8% OFF" },
      { name: "iPhone 14 Pro", price: 119999, rating: 4.0, img: Mobile6, offer: "12% OFF" },
    ],
    "Fashion Deals": [
      { name: "Womens Sandels", price: 799, rating: 4.2, img: Fashion1, offer: "25% OFF" },
      { name: "Mackup Shades", price: 999, rating: 4.3, img: Fashion2, offer: "15% OFF" },
      { name: "Men Casual Shoes", price: 1499, rating: 4.1, img: Fashion3, offer: "10% OFF" },
      { name: "Women Party ", price: 1999, rating: 4.5, img: Fashion4, offer: "20% OFF" },
      { name: "Men's Accessories", price: 2599, rating: 4.4, img: Fashion5, offer: "12% OFF" },
      { name: "Kid's Dress", price: 1299, rating: 4.3, img: Fashion6, offer: "30% OFF" },
    ],
    "Electronics": [
      { name: "Home Appliances", price: 4999, rating: 4.6, img: Elec1, offer: "15% OFF" },
      { name: "Study Accessories", price: 6999, rating: 4.7, img: Elec2, offer: "10% OFF" },
      { name: "Laptops", price: 29999, rating: 4.5, img: Elec3, offer: "12% OFF" },
      { name: "Samsung Smart TV", price: 54999, rating: 4.4, img: Elec4, offer: "20% OFF" },
      { name: "Wire Bluetooth", price: 75999, rating: 4.3, img: Elec5, offer: "5% OFF" },
      { name: "Samsung TV", price: 45999, rating: 4.2, img: Elec6, offer: "8% OFF" },
    ],
  };

  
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
    <div className="w-full pb-10 bg-gray-50">
      
      <div className="w-full overflow-hidden rounded-b-3xl shadow-lg">
        <img
          src={Banner}
          alt="Banner"
          className="w-full h-80 md:h-96 object-cover transform hover:scale-105 transition duration-500"
        />
      </div>

      
      {categories.map((cat, i) => (
        <div
          key={i}
          className={`max-w-7xl mx-auto mt-12 px-4 py-6 rounded-2xl bg-gradient-to-r ${cat.color} shadow-lg`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{cat.name}</h2>
            <button
              onClick={() => navigate(cat.path)}
              className="text-blue-600 font-semibold hover:underline"
            >
              See All
            </button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scroll-smooth">
            {categoryProducts[cat.name].map((item, j) => (
              <div
                key={j}
                className="bg-white w-52 flex-shrink-0 rounded-2xl shadow-md hover:shadow-2xl transform hover:scale-105 transition relative"
              >
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                  {item.offer}
                </div>

                <div className="overflow-hidden rounded-t-2xl h-40 flex items-center justify-center bg-gray-50">
                  <img src={item.img} alt={item.name} className="object-contain h-full w-full" />
                </div>

                <div className="p-3">
                  <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                  <p className="text-orange-600 font-bold mt-1">₹{item.price}</p>
                  <p className="text-yellow-500 text-xs mt-1">{renderStars(item.rating)}</p>

                  <button
                    onClick={() => addToCart(item)}
                    className="relative bg-yellow-400 text-black px-3 py-1 mt-2 rounded-full text-xs font-semibold w-full overflow-hidden group hover:bg-yellow-500 transition"
                  >
                    <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition duration-300"></span>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
