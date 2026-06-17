import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoReel from "@/components/VideoReel";
import Services from "@/components/Services";
import Comparison from "@/components/Comparison";
import CTA from "@/components/CTA";
import RobotCTA from "@/components/RobotCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        <Hero />
        <VideoReel />
        <Services />
        <Comparison />
        <CTA />
        <RobotCTA />
      </main>
      <Footer />
    </>
  );
}
