import Accordion from "../components/Accordion";
import Logo from "../components/Logo";
import ShopCollectionBtn from "../components/ShopCollectionBtn";
import ShoppingCart from "../components/ShoppingCart";

export default function Home() {
  return (
    <div className="p-4 bg-[#faedcd]">
      <nav className="flex justify-between items-center">
        <Logo />

        <div className="flex flex-nowrap gap-6 items-center">
          <ShoppingCart />
          <Accordion />
        </div>
      </nav>

      <header>
        <div className="py-6">
          <img
            src="src/assets/hero.jpg"
            alt="hero image"
            width="350"
            height="350"
            loading="lazy"
          />
        </div>

        <h1 className="text-4xl mb-8">Built for every step of your day</h1>

        <ShopCollectionBtn
          classname={`border border-[#588157] p-3 rounded-2xl font-bold text-[#588157]`}
        >
          Shop the Collection
        </ShopCollectionBtn>
      </header>
    </div>
  );
}
