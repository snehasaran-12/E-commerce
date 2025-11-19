import React, { useState } from "react";
import { useOrders } from "./OrdersContext";
import { useCart } from "./CartContext";
import { Trash2 } from "lucide-react";

export default function OrdersPage() {
  const { orders, removeOrderItem } = useOrders();
  const { clearCart } = useCart();

  const [selectedPayment, setSelectedPayment] = useState("");
  const [upiId, setUpiId] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const totalPrice = orders.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => {
    if (!selectedPayment) {
      alert("Please select a payment method");
      return;
    }
    if (selectedPayment === "UPI" && !upiId) {
      alert("Please enter your UPI ID");
      return;
    }
    setPaymentSuccess(true);
    clearCart();
  };

  if (paymentSuccess) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-full max-w-md">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Payment Successful!</h2>
          <p className="text-gray-700">Your order has been placed successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Your Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-600 text-lg">No orders yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
          <div className="md:col-span-2 space-y-4">
            {orders.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-4 flex items-center hover:shadow-xl transition-shadow duration-200"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-28 h-28 object-contain rounded-lg"
                />
                <div className="flex-1 ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-orange-600 font-bold text-lg mt-1">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => removeOrderItem(item.id)}
                  className="text-red-500 hover:text-red-700 ml-4"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
            <p className="text-lg font-semibold text-gray-700">
              Total Items: {orders.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
            <p className="text-2xl font-bold text-green-600">₹{totalPrice}</p>

            <div className="border-t pt-4 space-y-3">
              <h4 className="font-semibold text-gray-700">Choose Payment Method</h4>
              <div className="flex flex-col gap-3 mt-2">
                {/* GPay */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="GPay"
                    checked={selectedPayment === "GPay"}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                  />
                  <img
                    src="https://img.icons8.com/?size=100&id=am4ltuIYDpQ5&format=png&color=000000"
                    alt="GPay"
                    className="w-10 h-10"
                  />
                  <span className="text-gray-700 font-semibold">GPay</span>
                </label>

                {/* PhonePe */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="PhonePe"
                    checked={selectedPayment === "PhonePe"}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                  />
                  <img
                    src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/phonepe-icon.png"
                    alt="PhonePe"
                    className="w-10 h-10"
                  />
                  <span className="text-gray-700 font-semibold">PhonePe</span>
                </label>

                {/* UPI */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="UPI"
                    checked={selectedPayment === "UPI"}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                  />
                  <span className="text-gray-700 font-semibold">UPI</span>
                </label>
              </div>

              {/* UPI input */}
              {selectedPayment === "UPI" && (
                <input
                  type="text"
                  placeholder="Enter UPI ID"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="border p-2 rounded w-full mt-2"
                />
              )}

              {/* QR Images */}
              {selectedPayment === "GPay" && (
                <img
                  src="https://cdn-icons-png.flaticon.com/128/3932/3932086.png"
                  alt="GPay QR"
                  className="w-32 mx-auto mt-2"
                />
              )}
              {selectedPayment === "PhonePe" && (
                <img
                  src="https://cdn-icons-png.flaticon.com/128/3932/3932086.png"
                  alt="PhonePe QR"
                  className="w-32 mx-auto mt-2"
                />
              )}

              <button
                onClick={handlePayment}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl mt-4 transition-colors"
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
