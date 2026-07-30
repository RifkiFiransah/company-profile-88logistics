import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { About } from "@/components/site/About";
import { VisionMission } from "@/components/site/VisionMission";
import { Commitment } from "@/components/site/Commitment";
import { GeometricBackground } from "@/components/site/GeometricBackground";

export default function TentangKami() {
  return (
    <div className="relative isolate min-h-screen bg-background">
      <Navbar />
      <GeometricBackground variant="section" className="opacity-40" />
      <main className="pt-20">
        <About />
        <VisionMission />
        <Commitment />
      </main>
      <Footer />
    </div>
  );
}
