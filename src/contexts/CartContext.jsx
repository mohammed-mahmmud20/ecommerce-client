import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { user } = useAuth();

  // Load cart when user changes
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.id}`);
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } else {
      // عندما لا يكون هناك مستخدم، نحاول تحميل السلة العامة
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        setCartItems([]); // تفريغ السلة إذا لم يكن هناك بيانات محفوظة
      }
    }
  }, [user]);

  // Save cart whenever it changes
  useEffect(() => {
    if (cartItems && cartItems.length >= 0) {
      if (user) {
        localStorage.setItem(`cart_${user.id}`, JSON.stringify(cartItems));
      } else {
        localStorage.setItem("cart", JSON.stringify(cartItems));
      }
    }
  }, [cartItems, user]);

  const addToCart = (product, quantity = 1) => {
    if (!product) return;

    const productToAdd = {
      id: product.id,
      image: product.images ? product.images[0] : product.image, // يتحقق من وجود images array أو image مفرد
      price: product.price,
      name: product.name,
      category: product.category,
      originalPrice: product.originalPrice,
    };

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                ...productToAdd,
                quantity: item.quantity + quantity,
              }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            ...productToAdd,
            quantity,
          },
        ];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace("$", "").replace(",", ""));
      return total + price * item.quantity;
    }, 0);
  };

  const isInCart = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getCartTotal,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
