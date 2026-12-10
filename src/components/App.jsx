import { Route, Routes } from "react-router";
import Home from "../pages/home/HomePage";
import ShoppingCart from "../pages/ShoppingCartPage";
import Products from "../pages/ProductsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<ShoppingCart />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}
