// OrdersContext.jsx
import React, { createContext, useContext, useState } from "react";

export const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (cartItems) => {
    setOrders((prevOrders) => {
      const updatedOrders = [...prevOrders];

      cartItems.forEach((item) => {
        const existingIndex = updatedOrders.findIndex((o) => o.id === item.id);
        if (existingIndex !== -1) {
          updatedOrders[existingIndex].quantity += item.quantity;
        } else {
          updatedOrders.push({ ...item });
        }
      });

      return updatedOrders;
    });
  };

  const removeOrderItem = (id) => {
    setOrders((prevOrders) => prevOrders.filter((o) => o.id !== id));
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder, removeOrderItem }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);
