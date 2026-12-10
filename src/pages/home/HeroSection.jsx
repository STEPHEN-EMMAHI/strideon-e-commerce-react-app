import Button from "../../components/Button";
import heroImg from "../../assets/heroImg.png";

/* lucide react imports */
import { ShieldCheck } from "lucide-react";
import { Truck } from "lucide-react";
import { Headset } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section>
      <div className="mt-12">
        <h1 className="font-bold text-4xl text-[#171717] text-center px-6 leading-snug">
          <span className="text-amber-800">Built for every step</span> of your
          day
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
        <Button
          classname={`border border-[#171717] p-3 rounded-2xl font-bold text-white bg-amber-900 inline-flex items-center gap-4`}
        >
          Shop Now {<ArrowRight size={25} strokeWidth={2} />}
        </Button>
      </div>

      {/* trusty */}
      <div className="grid grid-cols-3 mt-12 px-4">
        <p className="flex flex-col items-center text-center gap-2">
          <span>
            <ShieldCheck size={24} strokeWidth={1.8} />
          </span>
          <span className="text-sm leading-tight">Secure Payments</span>
        </p>

        <p className="flex flex-col items-center text-center gap-2">
          <span>
            <Truck size={24} strokeWidth={1.8} />
          </span>
          <span className="text-sm leading-tight">Fast Delivery</span>
        </p>

        <p className="flex flex-col items-center text-center gap-2">
          <span>
            <Headset size={24} strokeWidth={1.8} />
          </span>
          <span className="text-sm leading-tight">24/7 Support</span>
        </p>
      </div>
    </section>
  );
}
