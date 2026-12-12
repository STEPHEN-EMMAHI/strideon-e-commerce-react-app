import Button from "../../components/Button";
import heroImg from "../../assets/heroImg.png";

/* lucide react imports */
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-16">
      <div className="mt-8">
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
          className="w-full h-85 object-cover"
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
    </section>
  );
}
