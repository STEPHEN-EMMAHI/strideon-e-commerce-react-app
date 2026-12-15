import { Route, Routes } from "react-router";

import Home from "../pages/home/HomePage";
import ShoppingCart from "../pages/ShoppingCartPage";
import Products from "../pages/ProductsPage";
import About from "../pages/about/About";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<ShoppingCart />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
