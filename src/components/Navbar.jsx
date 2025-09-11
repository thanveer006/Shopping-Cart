import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-[#083c74] text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl"></span>
          <span>ShopCart</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-yellow-400 font-medium transition">
            Home
          </Link>
          <Link
            to="/cart"
            className="hover:text-yellow-400 font-medium transition relative"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 rounded-full px-2 text-xs font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block text-white hover:text-yellow-400 transition"
          >
            Home
          </Link>
          <Link
            to="/cart"
            onClick={() => setIsOpen(false)}
            className="block text-white hover:text-yellow-400 transition"
          >
            Cart {totalItems > 0 && <span>({totalItems})</span>}
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block text-white hover:text-yellow-400 transition"
          >
            About
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
