"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/BasketContext";
import NewsletterSection from "../components/Newsletter";

const Basket: React.FC = () => {
  const { cart, removeFromCart, addToCart } = useCart();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setLoading(false);
  }, []);

  const updateCartItemQuantity = (id: number, delta: number) => {
    const item = cart.find((item) => item.id === id);
    if (item) {
      const newQuantity = item.quantity + delta;
      if (newQuantity > 0) {
        addToCart({ id, quantity: delta, price: item.price });
      }
    }
  };

  const clearCart = () => {
    cart.forEach((item) => removeFromCart(item.id));
  };

  const goToCheckout = () => {
    router.push("/checkout");
  };

  const calculateTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div>
      <div className="container mx-auto pt-10 md:pt-20 pb-20 md:pb-0 md:mb-40 p-8">
        <h1
          className="text-4xl font-semibold mb-8 text-center"
          data-cy="basket-title"
        >
          Basket
        </h1>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {loading ? (
            <p
              className="text-center text-lg text-gray-500"
              data-cy="loading-message"
            >
              Loading...
            </p>
          ) : (
            <>
              <ul className="divide-y divide-gray-200">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-center py-6"
                      data-cy={`cart-item-${item.id}`}
                    >
                      <div className="flex items-center">
                        <div className="ml-4">
                          <div
                            className="text-lg font-medium text-gray-900 md:mr-20 md:pb-3"
                            data-cy={`item-name-${item.id}`}
                          >
                            {item.name}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <button
                              className="bg-gray-200 text-sm text-black px-2 py-1 rounded-l-lg hover:bg-gray-300 transition duration-150"
                              data-cy={`decrement-${item.id}`}
                              onClick={() =>
                                updateCartItemQuantity(item.id, -1)
                              }
                            >
                              -
                            </button>
                            <span
                              className="px-3 py-1 border-t border-b border-gray-300 text-sm"
                              data-cy={`item-quantity-${item.id}`}
                            >
                              {item.quantity}
                            </span>
                            <button
                              className="bg-gray-200 text-sm text-black px-2 py-1 rounded-r-lg hover:bg-gray-300 transition duration-150"
                              data-cy={`increment-${item.id}`}
                              onClick={() => updateCartItemQuantity(item.id, 1)}
                            >
                              +
                            </button>
                            <span
                              className="ml-4 text-sm text-gray-700"
                              data-cy={`item-price-${item.id}`}
                            >
                              £{item.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <button
                          className="bg-none text-black text-base px-3 py-2 hover:text-gray-600 transition duration-100 ml-4"
                          data-cy={`remove-${item.id}`}
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))
                ) : (
                  <p
                    className="text-center text-lg text-gray-500"
                    data-cy="empty-cart-message"
                  >
                    Your cart is empty.
                  </p>
                )}
              </ul>
              {cart.length > 0 && (
                <div className="md:flex md:flex-row md:align-center md:justify-between text-center mt-8">
                  <div
                    className="md:flex text-lg font-semibold md:items-center"
                    data-cy="total-price"
                  >
                    Total Price: £{calculateTotalPrice().toFixed(2)}
                  </div>
                  <div className="mt-4 md:mt-0">
                    <button
                      className="bg-none text-black text-base py-2 rounded-lg hover:text-gray-600 transition duration-100 mr-4"
                      data-cy="clear-cart-button"
                      onClick={clearCart}
                    >
                      Clear Cart
                    </button>
                    <button
                      className="bg-black text-white text-lg px-5 py-2 rounded-lg hover:bg-gray-700 transition duration-100"
                      data-cy="checkout-button"
                      onClick={goToCheckout}
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <NewsletterSection />
    </div>
  );
};

export default Basket;
