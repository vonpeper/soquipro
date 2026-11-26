import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SoportesCatalog from "@/components/SoportesCatalog";
import MountCalculator from "@/components/MountCalculator";
import Services from "@/components/Services";
import Comparison from "@/components/Comparison";
import VideoReel from "@/components/VideoReel";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import RobotCTA from "@/components/RobotCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        <Hero />
        <SoportesCatalog />
        <MountCalculator />
        <Services />
        <Comparison />
        <VideoReel />
        <CTA />
        <FAQ />
        <RobotCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
