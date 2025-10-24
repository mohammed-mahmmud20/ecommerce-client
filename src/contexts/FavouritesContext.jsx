import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const FavouritesContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useFavourites = () => {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
};

export const FavouritesProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);
  const { user } = useAuth(); // إضافة استخدام useAuth

  // Load favourites from localStorage when user changes
  useEffect(() => {
    if (user) {
      const savedFavourites = localStorage.getItem(`favourites_${user.id}`);
      if (savedFavourites) {
        setFavourites(JSON.parse(savedFavourites));
      }
    } else {
      // عندما لا يكون هناك مستخدم، نحاول تحميل المفضلة العامة
      const savedFavourites = localStorage.getItem("favourites");
      if (savedFavourites) {
        setFavourites(JSON.parse(savedFavourites));
      } else {
        setFavourites([]); // تفريغ المفضلة إذا لم يكن هناك بيانات محفوظة
      }
    }
  }, [user]); // إعادة التحميل عندما يتغير المستخدم

  // Save favourites to localStorage whenever it changes
  useEffect(() => {
    if (favourites && favourites.length >= 0) {
      if (user) {
        localStorage.setItem(
          `favourites_${user.id}`,
          JSON.stringify(favourites)
        );
      } else {
        localStorage.setItem("favourites", JSON.stringify(favourites));
      }
    }
  }, [favourites, user]);

  const addToFavourites = (product) => {
    if (!product) return;

    setFavourites((prevFavourites) => {
      const existingProduct = prevFavourites.find(
        (item) => item.id === product.id
      );
      if (existingProduct) {
        return prevFavourites;
      }
      return [
        ...prevFavourites,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images ? product.images[0] : product.image, // دعم كلا النوعين من الصور
          category: product.category,
          originalPrice: product.originalPrice, // إضافة السعر الأصلي للمنتج
        },
      ];
    });
  };

  const removeFromFavourites = (productId) => {
    if (!productId) return;

    setFavourites((prevFavourites) => {
      const newFavourites = prevFavourites.filter(
        (item) => item.id !== productId
      );
      localStorage.setItem("favourites", JSON.stringify(newFavourites));
      return newFavourites;
    });
  };

  const toggleFavourite = (product) => {
    if (!product) return;

    if (isFavourite(product.id)) {
      removeFromFavourites(product.id);
    } else {
      addToFavourites(product);
    }
  };

  const clearFavourites = () => {
    setFavourites([]);
    localStorage.removeItem("favourites");
  };

  const getFavouritesCount = () => {
    return favourites.length;
  };

  const isFavourite = (productId) => {
    return favourites.some((item) => item.id === productId);
  };

  const value = {
    favourites,
    addToFavourites,
    removeFromFavourites,
    toggleFavourite,
    clearFavourites,
    getFavouritesCount,
    isFavourite,
  };

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
};
