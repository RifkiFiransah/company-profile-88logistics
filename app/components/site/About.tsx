"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, ArrowRightCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const warehouse = "/img/illustrations/warehouse.jpg";
const teams = "/img/teams/3.png";

const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), springConfig);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};

const POINTS = [
  "Armada Profesional",
  "Driver Berpengalaman",
  "Cold Storage Modern",
  "Pelacakan Pengiriman Real-time",
];

export function About() {
  return (
    <section id="tentang" className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* Background Ornaments */}
      <div className="absolute top-0 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <TiltCard>
              <div
                className="relative z-10 overflow-hidden rounded-4xl shadow-2xl"
                style={{ transform: "translateZ(20px)" }}
              >
                <img
                  src={teams}
                  alt="Tim PT. Delapan Delapan Logistics"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-4xl border-2 border-orange-500"
                style={{ transform: "translateZ(-10px)" }}
              />
              <div
                className="absolute -top-6 -left-6 -z-10 h-full w-full rounded-4xl bg-blue-900"
                style={{ transform: "translateZ(-20px)" }}
              />
            </TiltCard>
          </div>

          <div>
            <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-orange-600">
              TENTANG KAMI
            </span>
            <h2 className="mt-4 font-heading text-4xl font-extrabold text-blue-900 md:text-5xl">
              Perjalanan PT. Delapan
              <br />
              Delapan Logistics
            </h2>
            <div className="mt-6 h-1.5 w-24 bg-orange-500" />

            <p className="mt-8 text-base leading-relaxed text-gray-600">
              Berawal dari PB. H Mukti yang berdiri tahun 1996 sebagai sarana penunjang pengiriman
              beras di Kabupaten Kuningan, kini kami berkembang menjadi grup usaha 88 Logistics
              dengan 5 unit bisnis dan lebih dari 250 unit armada. PT. Delapan Delapan Logistics
              didirikan untuk menangani pekerjaan distribusi khusus lintas provinsi dengan solusi
              yang terintegrasi dan dapat diandalkan.
            </p>

            {/* <div className="mt-8 rounded-lg bg-gray-50 p-6 border-l-4 border-orange-500">
              <h4 className="text-blue-900 font-bold uppercase tracking-wide">
                PRIORITAS LAYANAN KAMI
              </h4>
            </div> */}

            <div className="mt-4 grid grid-cols-2 gap-4">
              {["Tepat Waktu", "Tepat Jumlah", "Tepat Distribusi", "Tepat Administrasi"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-blue-900 font-medium text-sm"
                  >
                    <CheckCircle2 className="h-5 w-5 text-orange-500" /> {item}
                  </div>
                ),
              )}
            </div>

            <Button
              asChild
              className="mt-8 bg-blue-900 text-white hover:bg-blue-800 px-8 py-6 text-lg transition-all hover:translate-x-2"
            >
              <a href="/layanan">
                Lihat Layanan Kami <ArrowRightCircle className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
