"use client";

import React from "react";
import { useRouter } from "next/router";

const ConfirmationOrderPage: React.FC = () => {
  const router = useRouter();
  const { query } = router;

  const {
    orderNumber,
    orderDate,
    shippingAddress,
    estimatedDelivery,
    cartItems,
  } = query;

  const items = cartItems
    ? JSON.parse(decodeURIComponent(cartItems as string))
    : [];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center text-gray-900">
          Order Confirmation
        </h1>
        <p className="text-lg text-gray-700 mb-4 text-center">
          Thank you for your order! Your order has been placed successfully.
        </p>
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Order Details</h2>
          <p className="text-sm text-gray-600 mt-2">
            Order Number: <span className="font-bold">{orderNumber}</span>
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Order Date: <span className="font-bold">{orderDate}</span>
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Shipping Address:{" "}
            <span className="font-bold">{shippingAddress}</span>
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Estimated Delivery:{" "}
            <span className="font-bold">{estimatedDelivery}</span>
          </p>
        </div>
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Items Ordered</h2>
          <ul className="divide-y divide-gray-200">
            {items.length > 0 ? (
              items.map((item: any) => (
                <li
                  key={item.id}
                  className="py-4 flex justify-between items-center"
                >
                  <div>
                    <div className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {item.quantity} x £{item.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-800">
                    £{(item.price * item.quantity).toFixed(2)}
                  </div>
                </li>
              ))
            ) : (
              <p className="text-center text-lg text-gray-600">
                No items found.
              </p>
            )}
          </ul>
        </div>
        <p className="text-sm text-gray-500 text-center">
          You will receive a confirmation email with further details once your
          order is processed.
        </p>
        <div className="mt-6 text-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="bg-black text-white text-lg px-6 py-3 rounded-lg hover:bg-gray-900 transition duration-200"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationOrderPage;
