import React from "react";
import { useLocation } from "react-router-dom";

export default function ProductList() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const category = params.get("cat");
  const subcategory = params.get("sub");

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Showing results for: {category} → {subcategory}
      </h2>

      {/* Here you will filter and show matched products */}
    </div>
  );
}
