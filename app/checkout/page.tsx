"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ErrorMessage from "../components/ErrorMessage";
import { useCart } from "../context/BasketContext";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const generateOrderNumber = () => {
  return (
    "ORD-" +
    Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0")
  );
};

const CheckoutPage: React.FC = () => {
  const { removeFromCart } = useCart();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [firstLineAddress, setFirstLineAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{
    orderNumber: string;
    shippingAddress: string;
  } | null>(null);
  const [orderItems, setOrderItems] = useState<CartItem[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const router = useRouter();

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      const cartItems = JSON.parse(storedCart);
      if (cartItems.length > 0) {
        setCart(cartItems);
        setOrderItems(cartItems);
      } else {
        setErrors({
          general:
            "Your cart is empty. Please add items to your cart before proceeding.",
        });
      }
    } else {
      setErrors({ general: "No order found. Please go back to the homepage." });
    }
  }, []);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    const currentYear = new Date().getFullYear();
    const currentYearShort = currentYear % 100;

    if (!name) {
      newErrors.name = "Full name is required.";
    }

    if (!firstLineAddress) {
      newErrors.firstLineAddress = "First line of address is required.";
    }

    if (!city) {
      newErrors.city = "City is required.";
    }

    if (!postcode) {
      newErrors.postcode = "Postcode is required.";
    }

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email address is invalid.";
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phone)) {
      newErrors.phone = "Phone number should be between 10 to 15 characters.";
    }

    const validCardNumber = "4444555566667777";
    if (cardNumber.replace(/\s+/g, "") !== validCardNumber) {
      newErrors.cardNumber = "Please enter a valid card number.";
    }

    const expiryMonthRegex = /^(0[1-9]|1[0-2])$/;
    const expiryYearRegex = /^[0-9]{2}$/;

    if (!expiryMonthRegex.test(expiryMonth)) {
      newErrors.expiryMonth = "Invalid month.";
    } else if (expiryMonth !== "12") {
      newErrors.expiryMonth = "Invalid month.";
    }

    if (!expiryYearRegex.test(expiryYear)) {
      newErrors.expiryYear = "Invalid year.";
    } else {
      const expiryYearFull = parseInt(expiryYear, 10);
      if (expiryYearFull < currentYearShort) {
        newErrors.expiryYear = "Must be 2024 or later.";
      } else if (
        expiryYearFull === currentYearShort &&
        parseInt(expiryMonth, 10) < new Date().getMonth() + 1
      ) {
        newErrors.expiryMonth = "Expiry month must be in the future.";
      } else if (expiryYear !== "30") {
        newErrors.expiryYear = "Invalid year";
      }
    }

    const cvvRegex = /^[0-9]{3}$/;
    if (!cvvRegex.test(cvv)) {
      newErrors.cvv = "Invalid CVV. It should be 3 digits.";
    } else if (cvv !== "987") {
      newErrors.cvv = "Invalid CVV.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) {
      setErrors({
        general:
          "Your cart is empty. Please add items to your cart before proceeding.",
      });
      return;
    }

    if (validateForm()) {
      const orderNumber = generateOrderNumber();
      const shippingAddress = `${firstLineAddress}, ${city}, ${postcode}`;

      localStorage.removeItem("cart");

      setOrderDetails({
        orderNumber,
        shippingAddress,
      });

      cart.forEach((item) => removeFromCart(item.id));
      setIsModalVisible(true);
    }
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    router.push("/");
  };

  return (
    <div className="flex flex-col lg:flex-row">
      <main className="flex-1 p-6 md:p-12 lg:p-16 lg:mt-14 bg-gray-100">
        {errors.general && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg max-w-md mx-auto mb-6">
            <p className="text-center text-lg">{errors.general}</p>
            <div className="text-center mt-4">
              <button
                onClick={() => router.push("/")}
                className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition duration-100"
                data-cy="homepage-button"
              >
                Go to Homepage
              </button>
            </div>
          </div>
        )}
        {cart.length > 0 && (
          <>
            <h1
              className="text-4xl font-semibold md:mt-10 mb-8 text-center"
              data-cy="basket-title"
            >
              Checkout
            </h1>
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="mb-4 font-bold text-center">Personal details</h3>
                <div className="mb-6">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="name-label"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="name-input"
                  />
                  {errors.name && (
                    <ErrorMessage dataCy="name" text={errors.name} />
                  )}
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="firstLineAddress"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="first-line-address"
                  >
                    Address
                  </label>
                  <input
                    type="text"
                    id="firstLineAddress"
                    value={firstLineAddress}
                    onChange={(e) => setFirstLineAddress(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="first-line-address-input"
                  />
                  {errors.firstLineAddress && (
                    <ErrorMessage
                      dataCy="address"
                      text={errors.firstLineAddress}
                    />
                  )}
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="city"
                  >
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="city"
                  />
                  {errors.city && (
                    <ErrorMessage dataCy="city" text={errors.city} />
                  )}
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="postcode"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="postcode"
                  >
                    Postcode
                  </label>
                  <input
                    type="text"
                    id="postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="postcode-input"
                  />
                  {errors.postcode && (
                    <ErrorMessage dataCy="postcode" text={errors.postcode} />
                  )}
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="email-label"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="email"
                  />
                  {errors.email && (
                    <ErrorMessage dataCy="email" text={errors.email} />
                  )}
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="phone-label"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    maxLength={12}
                    title="Phone number should not contain more than 12 numbers"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="phone"
                  />
                  {errors.phone && (
                    <ErrorMessage dataCy="phone" text={errors.phone} />
                  )}

                  <h3 className="mt-14 mb-4 font-bold text-center">
                    Card details
                  </h3>
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="cardNumber"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="card-number-label"
                  >
                    Card Number
                  </label>
                  <input
                    type="text"
                    id="cardNumber"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    maxLength={16}
                    title="Card number must be"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="card-number"
                  />
                  {errors.cardNumber && (
                    <ErrorMessage
                      dataCy="card-number"
                      text={errors.cardNumber}
                    />
                  )}
                </div>
                <div className="mb-6 flex space-x-4">
                  <div className="flex-1">
                    <label
                      htmlFor="expiryMonth"
                      className="block text-sm font-medium text-gray-800"
                      data-cy="expiry-month-label"
                    >
                      Expiry Month
                    </label>
                    <input
                      type="text"
                      id="expiryMonth"
                      value={expiryMonth}
                      onChange={(e) => setExpiryMonth(e.target.value)}
                      required
                      maxLength={2}
                      placeholder="MM"
                      pattern="(0[1-9]|1[0-2])"
                      title="Expiry month should be in MM format."
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                      data-cy="expiry-month"
                    />
                    {errors.expiryMonth && (
                      <ErrorMessage dataCy="month" text={errors.expiryMonth} />
                    )}
                  </div>
                  <div className="flex-1">
                    <label
                      htmlFor="expiryYear"
                      className="block text-sm font-medium text-gray-800"
                      data-cy="expiry-year-label"
                    >
                      Expiry Year
                    </label>
                    <input
                      type="text"
                      id="expiryYear"
                      value={expiryYear}
                      onChange={(e) => setExpiryYear(e.target.value)}
                      required
                      maxLength={2}
                      placeholder="YY"
                      pattern="[0-9]{2}"
                      title="Expiry year should be in YY format."
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                      data-cy="expiry-year"
                    />
                    {errors.expiryYear && (
                      <ErrorMessage dataCy="year" text={errors.expiryYear} />
                    )}
                  </div>
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="cvv"
                    className="block text-sm font-medium text-gray-800"
                    data-cy="cvv-label"
                  >
                    CVV
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    required
                    pattern="[0-9]{3}"
                    maxLength={3}
                    title="CVV should be 3 digits."
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-gray-700 focus:ring-gray-700 sm:text-sm"
                    data-cy="cvv-input"
                  />
                  {errors.cvv && (
                    <ErrorMessage dataCy="cvv" text={errors.cvv} />
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-black text-white text-lg px-6 py-3 mt-5 rounded-lg hover:bg-gray-700 transition duration-50 w-full"
                  data-cy="submit-button"
                >
                  Place Order
                </button>
              </form>
            </div>
          </>
        )}
      </main>
      {cart.length > 0 && (
        <aside className="w-full lg:w-1/3 bg-white p-6 lg:p-8 shadow-lg lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Cart Items</h2>
          <ul className="divide-y divide-gray-200">
            {cart.length > 0 ? (
              cart.map((item) => (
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
                Your cart is empty.
              </p>
            )}
          </ul>
        </aside>
      )}

      {isModalVisible && orderDetails && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-70"
          data-cy="modal-background"
          id="modal-background"
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg max-w-3xl w-full mx-4 md:mx-0"
            data-cy="modal-container"
            id="modal-container"
          >
            <h2
              className="text-2xl font-bold mb-4"
              data-cy="order-complete-title"
              id="order-complete-title"
            >
              Order Complete
            </h2>
            <p
              className="text-xl mb-4"
              data-cy="order-thank-you-message"
              id="order-thank-you-message"
            >
              Thank you for your order!
            </p>
            <p
              className="text-lg mb-4"
              data-cy="order-number"
              id="order-number"
            >
              Order Number: <strong>{orderDetails.orderNumber}</strong>
            </p>
            <p className="mb-4" data-cy="delivery-time" id="delivery-time">
              Expect delivery in 3-5 working days.
            </p>
            <div
              className="mb-6"
              data-cy="items-ordered-section"
              id="items-ordered-section"
            >
              <h3
                className="text-lg font-semibold"
                data-cy="items-ordered-title"
                id="items-ordered-title"
              >
                Items Ordered:
              </h3>
              <ul
                className="divide-y divide-gray-200"
                data-cy="items-ordered-list"
                id="items-ordered-list"
              >
                {orderItems.map((item) => (
                  <li
                    key={item.id}
                    className="py-2 flex justify-between items-center"
                    data-cy={`item-${item.id}`}
                    id={`item-${item.id}`}
                  >
                    <div
                      className="text-lg"
                      data-cy={`item-name-${item.id}`}
                      id={`item-name-${item.id}`}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-lg"
                      data-cy={`item-quantity-${item.id}`}
                      id={`item-quantity-${item.id}`}
                    >
                      {item.quantity} x £{item.price.toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={handleModalClose}
              className="bg-black text-white text-lg px-6 py-3 rounded-lg hover:bg-gray-700 transition duration-100"
              data-cy="modal-close-button"
              id="modal-close-button"
            >
              Go to Homepage
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
