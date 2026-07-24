import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Services } from "@/components/site/Services";
import { Fleet } from "@/components/site/Fleet";
import { Features } from "@/components/site/Features";

export default function Layanan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <Services />
        <Fleet />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
