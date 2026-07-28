import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Portfolios } from "@/components/site/Portfolios";
import { VisionMission } from "@/components/site/VisionMission";
import { Commitment } from "@/components/site/Commitment";
import { Features } from "@/components/site/Features";
import { Fleet } from "@/components/site/Fleet";
import { Partners } from "@/components/site/Partners";
import { Testimonials } from "@/components/site/Testimonials";
import { Careers } from "@/components/site/Careers";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        {/* <VisionMission /> */}
        {/* <Commitment /> */}
        <Services />
        {/* <Fleet /> */}
        <Features />
        <Portfolios />
        <Partners />
        <Testimonials />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
