import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "../context/BasketContext";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

const Header: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchVisible, setSearchVisible] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const { getTotalQuantity } = useCart();
  const cartQuantity = getTotalQuantity();

  useEffect(() => {
    const fetchData = async () => {
      if (searchTerm && searchTerm.length > 2) {
        try {
          const response = await fetch("http://localhost:8000/books/");
          const data = await response.json();

          const results = data.filter((item: any) =>
            item?.title.toLowerCase().includes(searchTerm.toLowerCase())
          );
          setSearchResults(results);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      } else {
        setSearchResults([]);
      }
    };

    fetchData();
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchVisible(false);
      }
    };

    if (isSearchVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSearchVisible]);

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const toggleSearch = () => {
    setSearchVisible((prev) => !prev);
    if (!isSearchVisible) {
      setTimeout(() => {
        searchRef.current?.focus();
      }, 100);
    }
  };

  return (
    <header
      className="header | px-3 md:block lg:block lg:fixed top-0 left-0 right-0 shadow-lg bg-white z-50 h-14 md:h-auto lg:h-auto flex items-center"
      data-cy="header"
      id="header"
    >
      <div
        className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex justify-between items-center"
        data-cy="header-container"
        id="header-container"
      >
        <Link href="/" data-cy="home-link" id="home-link">
          <div
            className="text-3xl font-bold text-gray-900"
            data-cy="site-title"
            id="site-title"
          >
            Bookstore
          </div>
        </Link>
        <div
          className="flex items-center"
          data-cy="icon-container"
          id="icon-container"
        >
          <FaSearch
            size={24}
            className="text-gray-700 hover:text-gray-900 mr-4 cursor-pointer"
            onClick={toggleSearch}
            data-cy="search-icon"
            id="search-icon"
          />
          <Link href="/basket" data-cy="basket-link" id="basket-link">
            <div
              className="text-gray-700 hover:text-gray-900 flex items-center ml-4 relative"
              data-cy="basket-icon-container"
              id="basket-icon-container"
            >
              <FaShoppingCart size={24} />
              {cartQuantity > 0 && (
                <span
                  className="absolute -top-2 -right-2 bg-blue-800 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs"
                  data-cy="cart-quantity"
                  id="cart-quantity"
                >
                  {cartQuantity}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>
      {isSearchVisible && (
        <div
          ref={searchContainerRef}
          className="w-full bg-white shadow-lg p-4"
          data-cy="search-container"
          id="search-container"
        >
          <input
            type="text"
            placeholder="Search book title"
            className="w-full border rounded-md px-2 py-1"
            value={searchTerm}
            onChange={handleSearchInput}
            ref={searchRef}
            data-cy="search-input"
            id="search-input"
          />
          {searchResults?.length > 0 && (
            <div
              className="mt-2 bg-white w-full h-full z-10"
              data-cy="search-results"
              id="search-results"
            >
              <p
                className="font-bold mt-10"
                data-cy="search-results-title"
                id="search-results-title"
              >
                Search Results
              </p>
              {searchResults.map((result) => (
                <Link
                  href={`/book/${result.id}`}
                  onClick={toggleSearch}
                  key={result.id}
                  data-cy={`search-result-${result.id}`}
                  id={`search-result-${result?.id}`}
                >
                  <div
                    className="p-2 hover:bg-gray-200 text-gray-700 cursor-pointer"
                    data-cy="search-result-item"
                    id={`search-result-item-${result?.id}`}
                  >
                    {result?.title}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
