import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import MapPicker from "./Components/MapPicker";
import LocationPage from "./Components/LocationPage";
import OrdersPage from "./Components/OrdersPage";
import { OrdersProvider } from "./Components/OrdersContext";
import ProductsPage from "./Components/ProductsPage";
import { CartProvider } from "./Components/CartContext";

import CartPage from "./Components/CartPage";
import HomePage from "./Components/HomePage";

import SignInPage from "./Components/SignInPage";
import CreateAccountPage from "./Components/CreateAccountPage";
import { LanguageProvider } from "./Components/LanguageContext";
import CategoryPage from "./Components/CategoryPage";
import TodaysDeals from "./Components/TodaysDeals";
import MobilePage from "./Components/MobilesPage";
import FashionPage from "./Components/FashionPage";
import ElectronicsPage from "./Components/ElectronicsPage";
import KitchenPage from "./Components/KitchenPage";
import Footer from "./Components/Footer";

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <OrdersProvider> {/* ✅ corrected */}
          <Router>
            <Header />
            <Routes>
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/" element={<HomePage />} />
               <Route path="/pick-location" element={<MapPicker />} />
                <Route path="/select-location" element={<LocationPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/category/:name" element={<CategoryPage />} />
              <Route path="/todays-deals" element={<TodaysDeals />} />
              <Route path="/mobiles" element={<MobilePage />} />
              <Route path="/fashion" element={<FashionPage />} />
              <Route path="/electronics" element={<ElectronicsPage />} />
              <Route path="/kitchen" element={<KitchenPage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/create-account" element={<CreateAccountPage />} />
            </Routes>
            <Footer />
          </Router>
        </OrdersProvider>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
