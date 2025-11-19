import React from "react";
import { Link } from "react-router-dom";
import AllCategories from "./AllCategories";
import { AiFillHome } from "react-icons/ai";

export default function SubNavbar() {
  const horizontalCategories = [
    { name: "Today's Deals", path: "/todays-deals" },
    { name: "Mobiles", path: "/mobiles" },
    { name: "Fashion", path: "/fashion" },
    { name: "Electronics", path: "/electronics" },
    { name: "Kitchen", path: "/kitchen" },
    
  ];

  return (
    <nav className="w-full bg-[#232F3E] text-white h-10 flex items-center px-4 gap-4 shadow-inner relative">
      
      {/* All Categories Hamburger */}
      <AllCategories />

      {/* ✅ Home Button (Add Here) */}
      <Link
        to="/"
        className="flex items-center gap-1 px-3 py-1 hover:bg-[#37475A] rounded cursor-pointer text-sm"
      >
        <AiFillHome size={18} />
        <span>Home</span>
      </Link>

      {/* Horizontal Categories */}
      <div className="flex items-center gap-4 overflow-x-auto">
        {horizontalCategories.map((cat, index) => (
          <Link
            to={cat.path}
            key={index}
            className="flex items-center gap-1 px-2 py-1 hover:bg-[#37475A] rounded cursor-pointer text-sm"
          >
            {cat.name}
          </Link>
        ))}
      </div>
      
    </nav>
  );
}
