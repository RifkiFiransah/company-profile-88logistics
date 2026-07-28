import { Navbar } from "@/components/site/Navbar";
import { Portfolios } from "@/components/site/Portfolios";
import { Footer } from "@/components/site/Footer";

export default function PortfoliosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <Portfolios showAll={true} />
      </main>
      <Footer />
    </div>
  );
}
