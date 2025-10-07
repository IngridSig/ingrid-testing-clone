"use client";

import { useState, useEffect } from "react";
import NewsletterSection from "@/app/components/Newsletter";
import { useCart } from "@/app/context/BasketContext";
import Loading from "@/app/components/Loading";

interface Product {
  id: string;
  author: string;
  title: string;
  price: number;
  description: string;
  genre: string;
  image_url: string;
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();
  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:8000/books/${params.id}`);
        if (!response.ok) throw new Error('Product not found');
        const product = await response.json();
        setData(product);
      } catch (err: any) {
        setError(err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [params.id]);

  const ProductClientComponent = ({ product }: { product: Product | null }) => {
    const [isAdded, setIsAdded] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const handleQuantityChange = (delta: number) => {
      setQuantity((prevQuantity) => Math.max(1, prevQuantity + delta));
    };

    const handleAddToCart = () => {
      if (product) {
        addToCart({
          id: parseInt(product.id),
          name: product.title,
          price: product.price,
          quantity,
        });
        setIsAdded(true);
      }
    };

    return (
      <div>
        {loading && <Loading />}
        {error && (
          <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-3xl font-bold text-gray-600 mb-4">
              Oops! Product Not Found
            </h1>
            <p className="text-lg text-gray-700 mb-6 mx-8">
              {error}
            </p>
            <div className="flex space-x-4">
              <a
                href="/"
                className="px-6 py-4 bg-black text-white rounded text-xl hover:bg-gray-800 transition hover:text-white duration-100"
              >
                Return to homepage
              </a>
            </div>
          </div>
        )}
        {product && (
          <div className="container mx-auto py-0 pb-20 md:py-8 md:mb-20 lg:py-8 px-8 md:px-0">
            <div className="flex flex-col md:flex-row mt-8 md:mt-20 lg:mt-20">
              <div className="w-full md:w-1/2 mb-8 md:mb-0">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 md:hidden lg:hidden text-center">
                  {product.title}
                </h2>
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-auto rounded-lg shadow-md"
                  id={`product-image-${product.id}`}
                  data-cy={`product-image-${product.id}`}
                />
              </div>
              <div className="w-full md:w-1/2 md:pl-12">
                <h1
                  className="text-4xl font-semibold mb-4"
                  id={`product-name-${product.id}`}
                  data-cy={`product-name-${product.id}`}
                >
                  {product.title}
                </h1>
                <h3
                  className="text-xl font-semibold mb-4 text-gray-500"
                  id={`product-author-${product.id}`}
                  data-cy={`product-author-${product.id}`}
                >
                  {product.author}
                </h3>
                <p
                  className="text-2xl text-gray-800 mb-6"
                  id={`product-price-${product.id}`}
                  data-cy={`product-price-${product.id}`}
                >
                  £{product.price}
                </p>
                <p
                  className="text-lg text-gray-600 mb-6"
                  id={`product-description-${product.id}`}
                  data-cy={`product-description-${product.id}`}
                >
                  {product.description}
                </p>
                <h3
                  className="text-lg mb-6"
                  id={`product-genre-${product.id}`}
                  data-cy={`product-genre-${product.id}`}
                >
                  Genre:
                  <span className="font-bold"> {product.genre}</span>
                </h3>
                <div className="flex items-center mb-6 space-x-2">
                  <button
                    type="button"
                    className="bg-gray-300 text-black px-4 py-3 rounded-lg"
                    onClick={() => handleQuantityChange(-1)}
                    id={`decrement-${product.id}`}
                    data-cy={`decrement-${product.id}`}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="h-12 text-center w-16 border border-gray-300 rounded-lg"
                    value={quantity}
                    readOnly
                    id={`quantity-${product.id}`}
                    data-cy={`quantity-${product.id}`}
                  />
                  <button
                    type="button"
                    className="bg-gray-300 text-black px-4 py-3 rounded-lg ml-2"
                    onClick={() => handleQuantityChange(1)}
                    id={`increment-${product.id}`}
                    data-cy={`increment-${product.id}`}
                  >
                    +
                  </button>
                </div>
                <button
                  className="bg-black text-white text-lg px-8 py-3 rounded-lg hover:bg-gray-700 transition duration-100 flex items-center justify-center"
                  onClick={handleAddToCart}
                  id={`add-to-cart-${product.id}`}
                  data-cy={`add-to-cart-${product.id}`}
                >
                  {isAdded ? (
                    <>
                      <svg
                        className="w-6 h-6 mr-2 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Added
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
        <NewsletterSection />
      </div>
    );
  };

  return <ProductClientComponent product={data} />;
}
