import { NavLink } from "react-router";

export default function Footer() {
  // scroll to top when home button is pressed
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-amber-800 px-12 py-18 flex flex-col gap-3 text-white text-sm">
      <NavLink to="/products">Explore New Arrivals</NavLink>
      <NavLink to="/about">About</NavLink>
      <p>Contact</p>
      <NavLink to="/" onClick={scrollToTop}>
        Home
      </NavLink>
      <small className="block text-center">
        &copy; Copyright {new Date().getFullYear()}
      </small>
    </footer>
  );
}
