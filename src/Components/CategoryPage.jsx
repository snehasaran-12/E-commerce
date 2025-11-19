import React from "react";
import { useParams } from "react-router-dom";

export default function CategoryPage() {
  const { name } = useParams(); 

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold capitalize">{name} Category</h1>

      {/* 12 images grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[...Array(12)].map((_, i) => (
          <img
            key={i}
            src={`https://picsum.photos/300?random=${i}`}
            alt="category"
            className="rounded-lg shadow"
          />
        ))}
      </div>
    </div>
  );
}
