import React from "react";
import { Link } from "react-router-dom";
import { useFavourites } from "../contexts/FavouritesContext";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";

const FavouritesPage = () => {
  const { favourites, removeFromFavourites, clearFavourites } = useFavourites();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Please Login First
          </h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to view your favourites.
          </p>
          <Link
            to="/"
            className="bg-[#049473] text-white px-6 py-3 rounded-lg hover:bg-[#037a61] transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  if (favourites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Your Favourites is Empty
            </h1>
            <p className="text-gray-600 mb-6">
              Add some products to your favourites to get started.
            </p>
            <Link
              to="/"
              className="bg-[#049473] text-white px-6 py-3 rounded-lg hover:bg-[#037a61] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Your Favourites</h1>
          <button
            onClick={clearFavourites}
            className="text-red-500 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favourites.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Product Image */}
              <div className="aspect-square bg-gray-200">
                <img
                  src={
                    item.image ||
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  }
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {item.category}
                </span>
                <h3 className="text-lg font-semibold mt-2 text-gray-800 mb-2">
                  {item.name}
                </h3>
                <p className="text-xl font-bold text-[#049473] mb-4">
                  {item.price}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 bg-[#049473] text-white py-2 px-4 rounded-lg hover:bg-[#037a61] transition-colors text-sm font-medium"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromFavourites(item.id)}
                    className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove from favourites"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavouritesPage;
