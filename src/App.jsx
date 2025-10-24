import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { FavouritesProvider } from "./contexts/FavouritesContext";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import Categories from "./components/Categories";
import Banner from "./components/Banner";
import DealsOfTheDay from "./components/DealsOfTheDay";
import ProductGrid from "./components/ProductGrid";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";
import FavouritesPage from "./components/FavouritesPage";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavouritesProvider>
          <Router>
            <div className="min-h-screen bg-gray-50">
              <Header />
              <Navbar />
              <main>
                {" "}
                {/* إضافة padding للأعلى لتجنب تداخل المحتوى مع Navbar */}
                <Routes>
                  <Route
                    path="/"
                    element={
                      <>
                        <HeroCarousel />
                        <Categories />
                        <DealsOfTheDay />
                        <Banner />
                        <ProductGrid />
                      </>
                    }
                  />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/favourites" element={<FavouritesPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </FavouritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
