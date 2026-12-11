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
      </main>
    </div>
  );
}
