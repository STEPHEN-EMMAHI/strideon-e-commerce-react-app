import { Route, Routes, useLocation } from "react-router";

import Home from "../pages/home/HomePage";
import ShoppingCart from "../pages/ShoppingCartPage";
import Products from "../pages/ProductsPage";
import About from "../pages/about/About";
import { useEffect } from "react";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<ShoppingCart />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
