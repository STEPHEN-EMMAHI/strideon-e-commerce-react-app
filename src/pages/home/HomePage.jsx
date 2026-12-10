import Hero from "./HeroSection";
import NavBar from "./NavBar";

export default function Home() {
  return (
    <div className="bg-[##F8F5F0]">
      <header>
        <NavBar />
        <Hero />
      </header>
    </div>
  );
}
