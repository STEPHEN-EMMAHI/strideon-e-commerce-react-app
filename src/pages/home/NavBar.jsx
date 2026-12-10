import Logo from "../../components/Logo";
import ShoppingCart from "../../components/ShoppingCart";
import HamburgerMenu from "./HamburgerMenu";

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center pt-6 px-4">
      <Logo />

      <div className="flex flex-nowrap gap-6 items-center">
        <ShoppingCart />
        <HamburgerMenu />
      </div>
    </nav>
  );
}
