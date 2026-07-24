import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { About } from "@/components/site/About";
import { VisionMission } from "@/components/site/VisionMission";
import { Commitment } from "@/components/site/Commitment";

export default function TentangKami() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <About />
        <VisionMission />
        <Commitment />
      </main>
      <Footer />
    </div>
  );
}
