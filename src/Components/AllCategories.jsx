import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const categories = [
  {
    name: "Mobiles",
    subcategories: ["Smartphones", "Accessories", "Tablets", "Wearables"],
  },
  {
    name: "Electronics",
    subcategories: ["TVs", "Cameras", "Audio", "Gaming"],
  },
  {
    name: "Fashion",
    subcategories: ["Men", "Women", "Kids", "Footwear", "Jewellery"],
  },
  {
    name: "Home & Kitchen",
    subcategories: ["Furniture", "Decor", "Appliances", "Storage"],
  },
  
];

export default function AllCategories() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Hamburger + All */}
      <div
        className="flex items-center gap-1 px-2 py-1 hover:bg-[#37475A] rounded cursor-pointer text-sm font-semibold"
        onClick={() => setOpen(!open)}
      >
        <span>☰All</span>
        <ChevronDown size={14} />
      </div>

      {/* Mega Menu */}
      {open && (
        <div className="absolute top-full left-0 bg-white text-black w-80 shadow-lg rounded mt-1 z-50 p-4">
          {categories.map((cat, index) => (
            <div key={index} className="mb-4">
              <p className="font-bold text-sm mb-1">{cat.name}</p>
              <ul className="ml-2 space-y-1 text-sm">
                {cat.subcategories.map((sub, i) => (
                  <li
                    key={i}
                    className="hover:text-blue-600 cursor-pointer"
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
