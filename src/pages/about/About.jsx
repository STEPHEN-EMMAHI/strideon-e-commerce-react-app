/* lucide react imports */
import { Headset, ShieldCheck, Truck } from "lucide-react";
import { Target, Telescope } from "lucide-react";

import aboutHeroImg from "../../assets/about-hero-image.png";
import Reveal from "../../components/Reveal";
import Footer from "../home/Footer";
import { NavLink } from "react-router";

export default function About() {
  return (
    <section>
      <h3 className="text-center font-bold text-2xl w-fit p-4 mx-auto mt-4">
        About Us
      </h3>

      <div className="flex">
        <h2 className="font-bold text-3xl px-4 leading-snug mt-8 text-amber-800">
          More Than Shoes.{" "}
          <span className="block text-black">A statement Of Style.</span>
        </h2>

        <img
          src={aboutHeroImg}
          alt="A photo image of a shoe"
          className="p-4"
          height="240"
          width="240"
        />
      </div>

      <p className="px-4">
        We believe shoes are more than just footwear; they're an expression of
        your personality, confidence, and style.
      </p>

      <div className="px-4 py-6">
        <h3 className="text-2xl mb-4">
          Every Great Journey Begins With a Single Step.
        </h3>
        Our journey started with a simple passion: helping people express
        themselves through great footwear. We saw an opportunity to bring
        together style, comfort, and quality in one place, making it easier for
        everyone to find shoes that match their personality and lifestyle.
        Today, we're more than just a shoe store.
      </div>

      <Reveal>
        <div className="px-4 mx-4">
          <h3 className="text-center p-4 text-2xl">
            Our Purpose And Direction
          </h3>
          <div className="flex flex-col">
            <div className="flex flex-col items-center gap-3 p-2">
              <Target size={56} strokeWidth={1.8} />
              <h3 className="text-center text-xl">Mission</h3>
              <p className="text-center px-4">
                Delivering quality, comfort and style with every pair.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 p-2">
              <Telescope size={56} strokeWidth={1.8} />
              <h3 className="text-center text-xl">Vision</h3>
              <p className="text-center px-4">
                Becoming a trusted name in footwear and fashion.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        {/* why shop with us */}
        <section className="mt-12 px-4 text-sm mb-8">
          <h2 className="text-center text-2xl">Why Shop With Us?</h2>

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
        <Footer>
          <NavLink to="/">Home</NavLink>
          <small className="block text-center">
            &copy; Copyright {new Date().getFullYear()}
          </small>
        </Footer>
      </Reveal>
    </section>
  );
}
