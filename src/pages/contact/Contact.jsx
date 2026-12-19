import Cart from "../../components/Cart";
import Logo from "../../components/Logo";
import HamburgerMenu from "../home/HamburgerMenu";

import { useStore } from "../../store/useStore";
import { useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router";

export default function Contact() {
  const isOpenHambuger = useStore((state) => state.isOpenHamburgerMenu);
  const closeHambuger = useStore((state) => state.closeHambugerMenu);
  const openHamburger = useStore((state) => state.openHamburgerMenu);

  useEffect(() => {
    if (isOpenHambuger) document.body.style.overflow = "hidden";

    return () => (document.body.style.overflow = "");
  }, [isOpenHambuger]);

  return (
    <section>
      <nav className="flex justify-between py-8 px-4 items-center">
        <Logo />
        <div className="flex gap-4 items-center">
          <Cart />
          <HamburgerMenu>
            <button
              type="button"
              aria-label="toggle menu"
              aria-expanded={isOpenHambuger}
              onClick={openHamburger}
            >
              <Menu size={28} strokeWidth={2} />
            </button>

            <div
              className={`fixed inset-y-0 top-0 z-50 right-0 h-dvh w-screen overflow-y-auto transition-transform duration-200 bg-white ${isOpenHambuger ? "translate-x-0" : "translate-x-full"}`}
            >
              <div className="flex justify-end p-8">
                <button aria-label="open hamburger" onClick={closeHambuger}>
                  <X size={36} strokeWidth={2} />
                </button>
              </div>

              <ul className="flex flex-col justify-center items-center gap-8 mt-16">
                <li>
                  <NavLink to="/products" onClick={closeHambuger}>
                    Shop All
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products" onClick={closeHambuger}>
                    Explore New Arrivals
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products" onClick={closeHambuger}>
                    Category
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products" onClick={closeHambuger}>
                    New Arrivals
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products" onClick={closeHambuger}>
                    Featured Products
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" onClick={closeHambuger}>
                    About Us
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/cart" onClick={closeHambuger}>
                    My Cart
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" onClick={closeHambuger}>
                    Home
                  </NavLink>
                </li>
              </ul>
            </div>
          </HamburgerMenu>
        </div>
      </nav>

      <h2 className="text-center text-2xl">Contact Us</h2>
    </section>
  );
}
