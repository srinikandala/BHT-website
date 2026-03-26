import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import HowItWorks from "@/components/HowItWorks";
import Experience from "@/components/Experience";
import Cofounder from "@/components/Cofounder";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Capabilities />
      <HowItWorks />
      <Experience />
      <Cofounder />
      <Footer />
    </main>
  );
}
