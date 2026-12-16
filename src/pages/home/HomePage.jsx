import { featured_items } from "../../../data/data";
import Category from "./Category";
import Footer from "./Footer";
import Hero from "./HeroSection";
import NavBar from "./NavBar";

/* lucide react imports */
import { ShieldCheck } from "lucide-react";
import { Truck } from "lucide-react";
import { Headset } from "lucide-react";
import Testimonials from "./Testimonials";
import Reveal from "../../components/Reveal";

export default function Home() {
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

        <Reveal>
          {/* featured products */}
          <section className="mt-18 px-4 text-xl mb-4">
            <h2 className="text-center">Featured Products</h2>
            <ul className="grid grid-cols-2 items-center gap-4">
              {featured_items.map((item) => (
                <li key={item.id} className="flex flex-col items-center">
                  <img src={item.img} alt={item.alt} width="150" height="150" />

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
          {/* why shop with us */}
          <section className="mt-18 px-4 text-sm">
            <h2 className="text-center text-xl">Why Shop With Us</h2>

            <div className="grid grid-cols-3 pt-8 gap-3">
              <div className="flex flex-col items-center text-center gap-2 shadow-md p-8 rounded-2xl bg-[#f8f6f6]">
                <span>
                  <ShieldCheck size={24} strokeWidth={1.8} color="brown" />
                </span>
                <span className="leading-tight">Secure Payments</span>
              </div>

              <div className="flex flex-col items-center text-center gap-2 shadow-md p-8 rounded-2xl bg-[#f8f6f6]">
                <span>
                  <Truck size={24} strokeWidth={1.8} color="brown" />
                </span>
                <span className="leading-tight">Fast Delivery</span>
              </div>

              <div className="flex flex-col items-center text-center gap-2 shadow-md p-8 rounded-2xl bg-[#f8f6f6]">
                <span>
                  <Headset size={24} strokeWidth={1.8} color="brown" />
                </span>
                <span className="leading-tight">24/7 Support</span>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>
      </main>

      <Reveal>
        <Footer />
      </Reveal>
    </div>
  );
}
