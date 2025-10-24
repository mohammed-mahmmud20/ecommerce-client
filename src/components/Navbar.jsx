import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const Navbar = () => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  // eslint-disable-next-line no-unused-vars
  const { getCartCount, cartItems } = useCart();

  // إعادة تعيين العداد عند تسجيل الخروج
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.removeItem("cart");
    }
  }, [isAuthenticated]);

  return (
    <nav className="bg-[#049473] text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          {/* Shopping by Categories for Desktop */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center gap-2 px-6 py-3 bg-[#00e2ae] text-[#049473] font-semibold rounded-lg mr-4">
              <span>☰</span>
              Shopping by Categories
            </div>
          </div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
            <Link
              to="/"
              className="hover:text-[#00e2ae] transition-colors py-4"
            >
              Home
            </Link>
            <Link
              to="/"
              className="hover:text-[#00e2ae] transition-colors py-4"
            >
              Products
            </Link>

            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="hover:text-[#00e2ae] transition-colors py-4 flex items-center gap-1">
                Categories
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 bg-white text-gray-800 rounded-lg shadow-xl py-2 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Electronics
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Man
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Women
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Kids
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Home
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Sports
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Books
                </Link>
                <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                  Accessories
                </Link>
              </div>
            </div>

            <Link
              to="/"
              className="hover:text-[#00e2ae] transition-colors py-4"
            >
              Offers
            </Link>
            <Link
              to="/"
              className="hover:text-[#00e2ae] transition-colors py-4"
            >
              Elements
            </Link>
          </div>

          {/* Shopping by Categories + Menu Button for Mobile */}
          <div className="lg:hidden flex-1">
            <button
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="flex items-center gap-2 px-4 py-3 bg-[#00e2ae] text-[#049473] font-semibold rounded-lg w-full justify-center"
            >
              <span>☰</span>
              Shopping by Categories
            </button>
          </div>
        </div>

        {/* Mobile Categories Menu */}
        {isCategoriesOpen && (
          <div className="lg:hidden bg-[#00e2ae] text-[#049473] rounded-lg mt-2 py-2">
            <Link
              to="/"
              className="block px-4 py-2 font-semibold hover:bg-[#049473] hover:text-white text-center"
            >
              Home
            </Link>
            <Link
              to="/"
              className="block px-4 py-2 font-semibold hover:bg-[#049473] hover:text-white text-center"
            >
              Products
            </Link>
            <div className="border-t border-[#049473] mt-2 pt-2">
              <div className="px-4 py-2 font-bold text-center">Categories</div>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Electronics
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Man
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Women
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Kids
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Home
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Sports
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Books
              </Link>
              <Link
                to="/"
                className="block px-6 py-2 hover:bg-[#049473] hover:text-white text-center"
              >
                Accessories
              </Link>
            </div>
            <Link
              to="/"
              className="block px-4 py-2 font-semibold hover:bg-[#049473] hover:text-white text-center"
            >
              Offers
            </Link>
            <Link
              to="/"
              className="block px-4 py-2 font-semibold hover:bg-[#049473] hover:text-white text-center"
            >
              Elements
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
