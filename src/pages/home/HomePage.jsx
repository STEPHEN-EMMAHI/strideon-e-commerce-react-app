import { items } from "../../../data/data";
import Category from "./Category";
import Hero from "./HeroSection";
import NavBar from "./NavBar";

/* lucide react imports */
/* import { ShieldCheck } from "lucide-react";
import { Truck } from "lucide-react";
import { Headset } from "lucide-react";
 */

export default function Home() {
  return (
    <div className="bg-[##F8F5F0]">
      <header>
        <NavBar />
        <Hero />
      </header>

      <main>
        <Category />

        <section className="mt-18 px-4 text-xl mb-4">
          <h2 className="text-center">Featured Products</h2>
          <ul className="grid grid-cols-2 items-center gap-4">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col items-center">
                <p className="text-sm">⭐{item.badge}</p>

                <img src={item.img} alt={item.alt} width="150" height="150" />

                <p className="mb-4 text-sm">{item.name}</p>

                <div>
                  <div className="text-sm flex items-center bg-amber-900 text-white">
                    <span className="p-2">Add To Cart</span>
                    <button className="border px-3 py-2.5">+</button>
                    <button className="border px-3 py-2.5">-</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
