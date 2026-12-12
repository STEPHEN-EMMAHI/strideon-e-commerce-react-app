import Logo from "../../components/Logo";
import Cart from "../../components/Cart";
import HamburgerMenu from "./HamburgerMenu";

export default function NavBar() {
  return (
    <nav className="sticky top-0 left-0 z-50 w-full shadow-md flex justify-between items-center pt-6 px-4">
      <Logo />

      <div className="flex flex-nowrap gap-6 items-center">
        <Cart />
        <HamburgerMenu />
      </div>
    </nav>
  );
}
