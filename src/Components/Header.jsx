import React, { useContext, useState, useEffect } from "react";
import { Menu, MapPin, Search, ShoppingCart } from "lucide-react";
import { LanguageContext } from "./LanguageContext";
import { CartContext } from "./CartContext";
import { Link, useNavigate } from "react-router-dom";
import SignInDropdown from "./SignInDropdown";
import SubNavbar from "./SubNavbar";

export default function Header() {
  const { language, changeLanguage } = useContext(LanguageContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [location, setLocation] = useState("Your Location");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedLoc = localStorage.getItem("userLocation");
    if (savedLoc) setLocation(savedLoc);
  }, []);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (value === "mobiles") navigate("/mobiles");
    if (value === "fashion") navigate("/fashion");
    if (value === "electronics") navigate("/electronics");
    if (value === "kitchen") navigate("/kitchen");
    if (value === "all") navigate("/");
  };

  return (
    <>
      <header className="w-full text-white shadow-lg bg-[#131921]">

        {/* MAIN TOP BAR */}
        <div className="flex items-center justify-between w-full px-4 md:px-6 h-16 gap-4">

          {/* LEFT SECTION — LOGO + LOCATION */}
          <div className="flex items-center gap-4">

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu className="w-7 h-7 text-white" />
            </button>

            {/* LOGO */}
            <Link to="/" className="cursor-pointer relative">
              <div className="relative flex flex-col items-start select-none">
                <h1 className="text-3xl font-extrabold tracking-tight">
                  <span className="text-white">ama</span>
                  <span className="text-orange-400">zon</span>
                </h1>

                <svg
                  className="absolute left-0 -bottom-4 hidden md:block"
                  width="90"
                  height="20"
                  viewBox="0 0 90 20"
                  fill="none"
                >
                  <path
                    d="M5 5 C 20 18, 70 18, 85 5"
                    stroke="#FF9900"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M80 4 L89 5 L80 10"
                    stroke="#FF9900"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>

            {/* LOCATION */}
            <div
              onClick={() => navigate("/select-location")}
              className="hidden md:flex items-center gap-1 cursor-pointer px-2 py-1 rounded hover:border hover:border-white"
            >
              <MapPin className="w-5 h-5" />
              <div className="text-sm leading-tight">
                <p className="text-gray-300 text-[12px]">Deliver to</p>
                <p className="font-semibold">{location}</p>
              </div>
            </div>
          </div>

          {/* CENTER SECTION — SEARCH BAR */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="flex bg-white text-black rounded-md overflow-hidden h-10 shadow w-full max-w-[550px]">
              <select
                onChange={handleCategoryChange}
                className="bg-gray-200 text-black px-2 text-sm outline-none border-r"
              >
                <option value="all">All</option>
                <option value="mobiles">Mobiles</option>
                <option value="fashion">Fashion</option>
                <option value="electronics">Electronics</option>
                <option value="kitchen">Kitchen</option>
              </select>

              <input
                type="text"
                placeholder="Search Amazon..."
                className="flex-1 px-3 outline-none text-sm"
              />

              <button className="bg-orange-500 px-4 flex items-center justify-center">
                <Search className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>

          {/* RIGHT SECTION — LANGUAGE + ACCOUNT + ORDERS + CART */}
          <div className="flex items-center gap-6">

            {/* LANGUAGE FLAG */}
            <div className="hidden md:flex items-center gap-2 bg-black border border-gray-600 rounded px-2 py-1">
              <span className="text-xl">
                {language === "EN" && "🇬🇧"}
                {language === "HI" && "🇮🇳"}
                {language === "TA" && "🇱🇰"}
              </span>

              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-black text-white text-sm outline-none"
              >
                <option value="EN">🇬🇧 English</option>
                <option value="HI">🇮🇳 Hindi</option>
                <option value="TA">🇱🇰 Tamil</option>
              </select>
            </div>

            {/* ACCOUNT */}
            <div className="relative group cursor-pointer px-1 hidden md:block">
              <Link to="/signin">
                <p className="text-[12px] text-gray-300">Hello, sign in</p>
                <p className="text-sm font-bold">Account & Lists</p>
              </Link>

              <div className="absolute hidden group-hover:block right-0 top-full z-50">
                <SignInDropdown />
              </div>
            </div>

            {/* ORDERS */}
            <Link to="/orders" className="hidden md:block">
              <div className="cursor-pointer">
                <p className="text-xs">Returns</p>
                <p className="font-bold">& Orders</p>
              </div>
            </Link>

            {/* CART */}
            <Link to="/cart" className="flex items-center gap-1">
              <div className="relative">
                <ShoppingCart className="w-8 h-8" />
                <span className="absolute -top-1 -right-2 bg-[#FF9900] text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              </div>
              <span className="text-sm font-semibold hidden md:block">
                Cart
              </span>
            </Link>
          </div>
        </div>

        {/* MOBILE SEARCH BAR */}
        <div className="md:hidden px-4 pb-2">
          <div className="flex bg-white text-black rounded-md overflow-hidden h-10 shadow">
            <input
              type="text"
              placeholder="Search Amazon..."
              className="flex-1 px-3 outline-none text-sm"
            />

            <button className="bg-orange-500 px-4">
              <Search className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-[#232F3E] text-white p-4 space-y-3">

            <button className="flex gap-2 items-center">
              <MapPin className="w-5 h-5" /> {location}
            </button>

            <Link to="/signin" className="block">Sign In</Link>
            <Link to="/orders" className="block">Your Orders</Link>
            <Link to="/cart" className="block">Cart</Link>

            {/* MOBILE LANGUAGE */}
            <div>
              <p className="font-semibold mb-1">Language</p>
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-black text-white p-2 w-full rounded"
              >
                <option value="EN">🇬🇧 English</option>
                <option value="HI">🇮🇳 Hindi</option>
                <option value="TA">🇱🇰 Tamil</option>
              </select>
            </div>
          </div>
        )}
      </header>

      <SubNavbar />
    </>
  );
}
