import { NavLink } from "react-router";

export default function Footer() {
  // scroll to top when home button is pressed
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-[#f1faee] px-8 py-6 flex flex-col gap-3">
      <p>About</p>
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
