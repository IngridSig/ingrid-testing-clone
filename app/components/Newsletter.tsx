"use client";

import React, { useState } from "react";

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      setIsSubmitted(false);
      return;
    }

    setMessage("Thank you for subscribing!");
    setIsSubmitted(true);
    setEmail("");

    setTimeout(() => {
      setMessage("");
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold mb-4">Join Our Newsletter</h2>
        <p className="mb-8 text-lg">
          Get the latest updates on new books and upcoming events.
        </p>
        <form onSubmit={handleSubmit} className="flex justify-center">
          <input
            type="email"
            id="newsletter-email"
            data-cy="newsletter-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
            required
          />
          <button
            type="submit"
            id="subscribe-button"
            data-cy="subscribe-button"
            className="px-4 py-2 bg-white text-gray-900 font-semibold rounded-r-lg hover:bg-gray-200"
          >
            Subscribe
          </button>
        </form>
        {message && (
          <p
            id="subscription-message"
            data-cy="subscription-message"
            className={`mt-4 ${
              isSubmitted ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default NewsletterSection;
