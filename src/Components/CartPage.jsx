import React from "react";
import { useCart } from "./CartContext";
import { useOrders } from "./OrdersContext";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ✅ FIXED — NO clearCart()
  const handleProceed = () => {
    if (cartItems.length === 0) return;

    addOrder(cartItems);   // Add items to Orders page
    navigate("/orders");   // Go to Orders page
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow flex gap-4 items-center"
              >
                <img
                  src={item.img}
                  className="w-28 h-28 object-contain rounded"
                  alt={item.name}
                />

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-orange-600 font-bold text-lg">₹{item.price}</p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-300 px-3 py-1 rounded text-lg"
                    >
                      -
                    </button>

                    <span className="font-semibold text-lg">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-yellow-400 px-3 py-1 rounded text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-lg shadow h-fit">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>

            <p className="text-lg font-semibold mb-2">
              Total Items: {cartItems.length}
            </p>

            <p className="text-lg font-bold text-green-600">
              Total Price: ₹{totalPrice}
            </p>

            <button
              className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 rounded-lg"
              onClick={handleProceed}
            >
              Proceed to Buy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
