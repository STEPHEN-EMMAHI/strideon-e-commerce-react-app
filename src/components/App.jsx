import { Route, Routes, useLocation } from "react-router";
import { useEffect } from "react";

import Home from "../pages/home/HomePage";
import ShoppingCart from "../pages/ShoppingCartPage";
import Products from "../pages/ProductsPage";
import About from "../pages/about/About";
import Contact from "../pages/contact/Contact";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<ShoppingCart />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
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
