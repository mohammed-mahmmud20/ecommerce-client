import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // For demo purposes, accept any email/password combination
      const userData = {
        id: Date.now(),
        email,
        firstName: email.split("@")[0],
        lastName: "User",
        isLoggedIn: true,
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      // استرجاع البيانات المحفوظة للمستخدم
      const savedCart = getUserData(userData.id, "cart");
      const savedFavourites = getUserData(userData.id, "favourites");

      if (savedCart) localStorage.setItem("cart", JSON.stringify(savedCart));
      if (savedFavourites)
        localStorage.setItem("favourites", JSON.stringify(savedFavourites));

      return { success: true };
    } catch (error) {
      return { success: false, error: "Login failed" };
    }
  };

  const register = async (userData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newUser = {
        id: Date.now(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        isLoggedIn: true,
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));

      // استرجاع البيانات المحفوظة للمستخدم إذا كانت موجودة
      const savedCart = getUserData(newUser.id, "cart");
      const savedFavourites = getUserData(newUser.id, "favourites");

      if (savedCart) localStorage.setItem("cart", JSON.stringify(savedCart));
      if (savedFavourites)
        localStorage.setItem("favourites", JSON.stringify(savedFavourites));

      return { success: true };
    } catch (error) {
      return { success: false, error: "Registration failed" };
    }
  };

  const saveUserData = (userId, type, data) => {
    const key = `${type}_${userId}`;
    localStorage.setItem(key, JSON.stringify(data));
  };

  const getUserData = (userId, type) => {
    const key = `${type}_${userId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  };

  const logout = () => {
    if (user) {
      // حفظ البيانات قبل تسجيل الخروج
      const cart = localStorage.getItem("cart");
      const favourites = localStorage.getItem("favourites");
      if (cart) saveUserData(user.id, "cart", JSON.parse(cart));
      if (favourites)
        saveUserData(user.id, "favourites", JSON.parse(favourites));
    }

    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("favourites");
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
