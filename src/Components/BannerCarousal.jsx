import React from "react";

const banners = [
  "https://via.placeholder.com/1200x200?text=Big+Sale+Banner+1",
  "https://via.placeholder.com/1200x200?text=Big+Sale+Banner+2",
  "https://via.placeholder.com/1200x200?text=Big+Sale+Banner+3",
];

export default function BannerCarousel() {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex animate-slide whitespace-nowrap">
        {banners.map((banner, index) => (
          <img
            key={index}
            src={banner}
            alt={`Banner ${index + 1}`}
            className="w-full flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
}
