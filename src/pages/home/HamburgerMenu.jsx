import { useEffect, useState } from "react";

/* imports from lucide react */
import { Menu } from "lucide-react";
import { X } from "lucide-react";
import { NavLink } from "react-router";

export default function HamburgerMenu() {
  // controlling the opening and closing of hamburger menu
  const [openHamburgerMenu, setOpenHamburgerMenu] = useState(false);

  useEffect(() => {
    if (openHamburgerMenu) document.body.style.overflow = "hidden";

    return () => (document.body.style.overflow = "");
  }, [openHamburgerMenu]);

  return (
    <>
      <button
        type="button"
        aria-label="toggle menu"
        aria-expanded={openHamburgerMenu}
        onClick={() => setOpenHamburgerMenu(true)}
      >
        <Menu size={28} strokeWidth={2} />
      </button>

      <div
        className={`fixed inset-y-0 top-0 z-50 right-0 h-dvh w-screen overflow-y-auto transition-transform duration-200 bg-white ${openHamburgerMenu ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-end p-8">
          <button
            aria-label="open hamburger"
            onClick={() => setOpenHamburgerMenu(false)}
          >
            <X size={36} strokeWidth={2} />
          </button>
        </div>

        <ul className="flex flex-col justify-center items-center gap-8 mt-16">
          <li>
            <NavLink to="/products">Shop All</NavLink>
          </li>
          <li>
            <NavLink to="/products">Explore New Arrivals</NavLink>
          </li>
          <li>
            <NavLink to="/products">Category</NavLink>
          </li>
          <li>
            <NavLink to="/products">New Arrivals</NavLink>
          </li>
          <li>
            <NavLink to="/products">Featured Products</NavLink>
          </li>
          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact Us</NavLink>
          </li>
          <li>
            <NavLink to="/cart">My Cart</NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}
