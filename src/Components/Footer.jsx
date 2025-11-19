import React from "react";

export default function Footer() {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-gray-900 text-gray-300 mt-10">
      
      {/* Back to Top */}
      <div
        onClick={scrollToTop}
        className="text-center py-4 bg-gray-800 cursor-pointer hover:bg-gray-700"
      >
        Back to top
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 py-10 px-5">
        
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Get to Know Us</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Careers</li>
            <li>Press Releases</li>
            <li>Amazon Science</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Connect with Us</h3>
          <ul className="space-y-2">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Make Money with Us</h3>
          <ul className="space-y-2">
            <li>Sell on Amazon</li>
            <li>Affiliate Program</li>
            <li>Advertise Your Products</li>
            <li>Become a Partner</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Let Us Help You</h3>
          <ul className="space-y-2">
            <li>Your Account</li>
            <li>Returns</li>
            <li>Help Center</li>
            <li>100% Purchase Protection</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 text-center text-sm">
        © 2025 YourShop — All Rights Reserved
      </div>
    </div>
  );
}
