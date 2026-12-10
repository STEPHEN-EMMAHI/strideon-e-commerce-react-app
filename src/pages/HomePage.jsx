import HamburgerMenu from "../components/HamburgerMenu";
import Logo from "../components/Logo";
import ShopCollectionBtn from "../components/ShopCollectionBtn";
import ShoppingCart from "../components/ShoppingCart";
import heroImg from "../assets/heroImg.png";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Home() {
  return (
    <div className="bg-[##F8F5F0]">
      <header>
        {/* navigation */}
        <nav className="flex justify-between items-center pt-6 px-4">
          <Logo />

          <div className="flex flex-nowrap gap-6 items-center">
            <ShoppingCart />
            <HamburgerMenu />
          </div>
        </nav>

        <section>
          {/* hero section */}
          <div className="mt-12">
            <h1 className="font-bold text-4xl text-[#171717] text-center px-6 leading-snug">
              <span className="text-amber-800">Built for every step</span> of
              your day
            </h1>
            <p className="text-center px-6 py-4">
              Step into confidence with shoes designed for every occasion.
            </p>
          </div>

          <div>
            <img
              src={heroImg}
              alt="A shoe image"
              className="w-full h-80 object-cover"
              loading="lazy"
            />
          </div>

          <div className="flex justify-center mt-16">
            <ShopCollectionBtn
              classname={`border border-[#171717] p-3 rounded-2xl font-bold text-white bg-amber-900`}
            >
              Shop Now
              <span className="fa-solid">&nbsp;&nbsp;{"\uf061"}</span>
            </ShopCollectionBtn>
          </div>
        </section>
      </header>
    </div>
  );
}
