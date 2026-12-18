import { Route, Routes, useLocation } from "react-router";
import { useEffect, lazy, Suspense } from "react";

/* lazy load imports */
const Home = lazy(() => import("../pages/home/HomePage"));
const ShoppingCart = lazy(() => import("../pages/ShoppingCartPage"));
const Products = lazy(() => import("../pages/ProductsPage"));
const About = lazy(() => import("../pages/about/About"));
const Contact = lazy(() => import("../pages/contact/Contact"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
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
