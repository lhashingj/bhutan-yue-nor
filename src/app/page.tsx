import Hero from "@/components/Hero";
import MotionReel from "@/components/MotionReel";
import About from "@/components/About";
import Experiences from "@/components/Experiences";
import Services from "@/components/Services";
import Credentials from "@/components/Credentials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <MotionReel />
      <About />
      <Experiences />
      <Services />
      <Credentials />
      <Gallery />
      <Contact />
    </>
  );
}
