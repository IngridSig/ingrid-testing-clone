import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-black py-8 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-between">
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h3 className="text-lg font-bold">About Us</h3>
            <p className="mt-4 text-gray-400 mr-20 lg:mr-10">
              We are a passionate bookstore dedicated to bringing you the best
              reads from around the world.
            </p>
          </div>
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  Featured Books
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-bold">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <span className="sr-only">Facebook</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.676 0H1.324C.594 0 0 .594 0 1.324v21.352C0 23.406.594 24 1.324 24h11.495v-9.294H9.69V11.29h3.129V8.743c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.465.098 2.797.142v3.244l-1.919.001c-1.505 0-1.796.716-1.796 1.763v2.312h3.591l-.468 3.416h-3.123V24h6.126c.73 0 1.324-.594 1.324-1.324V1.324C24 .594 23.406 0 22.676 0z" />
                </svg>
              </a>
              <a
                href="https://www.twitter.com/"
                target="_blank"
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <span className="sr-only">Twitter</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557a9.831 9.831 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3.1a9.864 9.864 0 0 1-3.127 1.195A4.917 4.917 0 0 0 16.616.003c-2.72 0-4.924 2.206-4.924 4.923 0 .385.043.761.127 1.122C7.728 5.84 4.1 4.017 1.671 1.149a4.913 4.913 0 0 0-.667 2.476c0 1.708.869 3.213 2.188 4.096a4.904 4.904 0 0 1-2.231-.617v.063c0 2.385 1.694 4.374 3.946 4.827a4.934 4.934 0 0 1-2.224.085c.628 1.957 2.445 3.379 4.6 3.418A9.868 9.868 0 0 1 0 19.542 13.91 13.91 0 0 0 7.548 22c9.057 0 14.009-7.503 14.009-14.009 0-.213-.005-.425-.014-.636A9.985 9.985 0 0 0 24 4.557z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <span className="sr-only">Instagram</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.2 0 3.584.013 4.85.07 1.366.062 2.633.343 3.608 1.318.975.975 1.256 2.242 1.318 3.608.057 1.266.07 1.65.07 4.85s-.013 3.584-.07 4.85c-.062 1.366-.343 2.633-1.318 3.608-.975.975-2.242 1.256-3.608 1.318-1.266.057-1.65.07-4.85.07s-3.584-.013-4.85-.07c-1.366-.062-2.633-.343-3.608-1.318-.975-.975-1.256-2.242-1.318-3.608-.057-1.266-.07-1.65-.07-4.85s.013-3.584.07-4.85c.062-1.366.343-2.633 1.318-3.608.975-.975 2.242-1.256 3.608-1.318 1.266-.057 1.65-.07 4.85-.07M12 0C8.741 0 8.332.014 7.052.072 5.772.13 4.548.413 3.465 1.496 2.382 2.579 2.1 3.803 2.042 5.083.985 6.363.971 6.772.971 12c0 5.228.014 5.637.072 6.917.058 1.28.341 2.504 1.424 3.587s2.307 1.366 3.587 1.424C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.28-.058 2.504-.341 3.587-1.424s1.366-2.307 1.424-3.587C23.986 17.668 24 17.259 24 12s-.014-5.637-.072-6.917c-.058-1.28-.341-2.504-1.424-3.587S19.728.413 18.448.072C17.168.014 16.759 0 12 0zm0 5.838a6.162 6.162 0 0 0-6.162 6.162A6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162a3.998 3.998 0 1 1 0-7.996 3.998 3.998 0 0 1 0 7.996zm6.406-11.845a1.44 1.44 0 1 1 0-2.882 1.44 1.44 0 0 1 0 2.882z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400">
            &copy; 2024 Bookstore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
