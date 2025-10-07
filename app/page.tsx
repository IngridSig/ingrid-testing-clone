"use client";

import { useState, useEffect } from "react";
import NewsletterSection from "./components/Newsletter";
import BookCard from "./components/BookCard";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/books/`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  const firstThreeBooks = data.slice(0, 8);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="bg-cover bg-center h-screen"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      >
        <div className="flex items-center justify-center h-full bg-black bg-opacity-50">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Welcome to Our Bookstore
            </h1>
            <p className="text-lg md:text-2xl mb-10">
              Discover your next great read
            </p>
            <a
              className="px-8 py-4 bg-black text-white font-semibold rounded-lg shadow-md hover:bg-gray-800 transition duration-300 hover:text-white"
              href="#featured-books"
            >
              Browse Books
            </a>
          </div>
        </div>
      </section>

      <section
        id="featured-books"
        className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
          Featured Books
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-3 lg:grid-cols-4">
          {firstThreeBooks.map((book, key) => (
            <BookCard
              key={key}
              id={book?.id}
              title={book?.title}
              author={book?.author}
              imageUrl={book?.image_url}
            />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
