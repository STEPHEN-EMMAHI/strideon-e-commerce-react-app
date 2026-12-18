import { featured_items } from "../../../data/data";
import Category from "./Category";
import Footer from "./Footer";
import Hero from "./HeroSection";
import NavBar from "./NavBar";

/* lucide react imports */
import Testimonials from "./Testimonials";
import Reveal from "../../components/Reveal";
import Activity from "./Activity";
import { NavLink } from "react-router";

export default function Home() {
  // scroll to top when home button is pressed
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[##F8F5F0]">
      <header>
        <NavBar />
        <Hero />
      </header>

      <main>
        <Reveal>
          <Category />
        </Reveal>

        {/* featured products */}
        <Reveal>
          <section className="mt-18 px-4 text-xl mb-4">
            <h2 className="text-center font-bold">Featured Products</h2>
            <ul className="grid grid-cols-2 items-center gap-4">
              {featured_items.map((item) => (
                <li key={item.id} className="flex flex-col items-center">
                  <img
                    src={item.img}
                    alt={item.alt}
                    width="150"
                    height="150"
                    loading="lazy"
                  />

                  <p className="text-sm">
                    <span>{item.rating}</span>
                  </p>

                  <p className="mb-4 text-sm">{item.name}</p>

                  <div className="text-sm flex items-center gap-4">
                    <button className="border px-4 py-2.5 bg-amber-900 text-white">
                      -
                    </button>
                    <button className="border px-4 py-2.5 bg-amber-900 text-white">
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <Activity />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>
      </main>

      <Reveal>
        <Footer>
          <NavLink to="/products">Explore New Arrivals</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
          <NavLink to="/" onClick={scrollToTop}>
            Home
          </NavLink>
          <small className="block text-center">
            &copy; Copyright {new Date().getFullYear()}
          </small>
        </Footer>
      </Reveal>
    </div>
  );
}
