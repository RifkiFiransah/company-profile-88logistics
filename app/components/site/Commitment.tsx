"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Clock, CheckCircle2, ShieldCheck, Route } from "lucide-react";
import { BackgroundOrnaments } from "./BackgroundOrnaments";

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
      className="h-full"
    >
      {children}
    </motion.div>
  );
};

export function Commitment() {
  const commitments = [
    {
      title: "Layanan 24 Jam",
      desc: "Layanan 24 jam untuk kemudahan pelanggan dalam kondisi mendesak.",
      icon: Clock,
    },
    {
      title: "Ketepatan Waktu",
      desc: "Menjamin pengiriman tepat waktu sebagai standar profesionalisme kami.",
      icon: CheckCircle2,
    },
    {
      title: "Keamanan Barang",
      desc: "Menjamin keamanan barang dengan pengawasan ketat dan pertanggungjawaban penuh.",
      icon: ShieldCheck,
    },
    {
      title: "Keamanan Perjalanan",
      desc: "Didukung GPS, pemantauan rute, dan pelatihan rutin pengemudi.",
      icon: Route,
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* <BackgroundOrnaments /> */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-200/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl font-extrabold text-blue-900 tracking-tight">
            KOMITMEN KAMI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 bg-orange-500 rounded-full" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 perspective-[1000px]">
          {commitments.map((item, i) => (
            <TiltCard key={i}>
              <div
                className="bg-white/60 backdrop-blur-xl p-8 border border-white/50 rounded-3xl shadow-sm hover:shadow-lg transition-all group hover:-translate-y-1 h-full"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <item.icon size={24} />
                </div>
                <h4 className="mb-3 font-bold text-lg text-blue-900 group-hover:text-orange-500">
                  {item.title}
                </h4>
                <p className="text-blue-900/80 leading-relaxed text-sm">{item.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
