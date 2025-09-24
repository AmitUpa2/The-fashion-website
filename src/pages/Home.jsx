import BoysGirlsSection from "../components/BoysGirlsSection";
// import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <div>
      <BoysGirlsSection />
      <Testimonials />
      <div className="text-center py-10 text-xl font-semibold">
        Boys & Girls Fashion Section Coming Soon...
      </div>
    </div>
  );
}
