import { Headset, ShieldCheck, Truck } from "lucide-react";
import aboutHeroImg from "../../assets/about-hero-image.png";
import Reveal from "../../components/Reveal";

export default function About() {
  return (
    <section>
      <h3 className="text-center font-bold text-2xl w-fit p-4 mx-auto mt-8">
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
        your personality, confidence, and style. Our mission is to bring you
        quality, comfort, and trendy designs that make every step worthwhile.
        Whether you're dressing up or keeping it casual, we've got the perfect
        pair for every occasion.
      </p>

      <div className="px-4 py-6">
        <h3 className="text-2xl">
          Every Great Journey Begins With a Single Step.{" "}
        </h3>
        Our journey started with a simple passion: helping people express
        themselves through great footwear. We saw an opportunity to bring
        together style, comfort, and quality in one place, making it easier for
        everyone to find shoes that match their personality and lifestyle.
        Today, we're more than just a shoe store. We're a brand built around
        confidence, individuality, and the belief that every step should be
        taken in style. Whether you're looking for everyday comfort or something
        that makes a statement, we're here to help you find your perfect pair.
      </div>

      <div>
        <Reveal>
          <div className="flex">
            <div>
              <h3>Mission</h3>
              <p></p>
            </div>
            <div>
              <h3>Vision</h3>
              <p></p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal>
        {/* why shop with us */}
        <section className="mt-18 px-4 text-sm mb-8">
          <h2 className="text-center">Why Shop With Us</h2>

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
    </section>
  );
}
