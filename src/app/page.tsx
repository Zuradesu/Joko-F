import Navbar from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import Marquee from "@/components/sections/marquee";
import Services from "@/components/sections/services";
import Pricing from "@/components/sections/pricing";
import HowItWorks from "@/components/sections/how-it-works";
import Faq from "@/components/sections/faq";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Services />
        <Pricing />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
