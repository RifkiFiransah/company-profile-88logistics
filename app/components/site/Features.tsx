"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Clock, ShieldCheck, Snowflake, UserCheck } from "lucide-react";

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

const FEATURES = [
  {
    icon: Clock,
    title: "Tepat Waktu",
    desc: "Pengiriman sesuai jadwal dengan armada yang selalu siap kapan pun dibutuhkan.",
  },
  {
    icon: ShieldCheck,
    title: "Aman & Terpercaya",
    desc: "Sistem monitoring dan SOP ketat untuk menjamin keamanan setiap barang.",
  },
  {
    icon: Snowflake,
    title: "Cold Chain System",
    desc: "Menjaga kualitas produk sensitif dengan teknologi pendingin modern.",
  },
  {
    icon: UserCheck,
    title: "Profesional",
    desc: "Tim berpengalaman dan terlatih di bidang logistik siap melayani Anda.",
  },
];

import { BackgroundOrnaments } from "./BackgroundOrnaments";

export function Features() {
  return (
    <section id="keunggulan" className="relative py-20 overflow-hidden" data-aos="fade-up">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-blue-900 md:text-4xl">
            KEUNGGULAN KAMI
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 perspective-[1000px]">
          {FEATURES.map((f) => (
            <TiltCard key={f.title}>
              <div
                className="bg-white/60 backdrop-blur-xl p-8 border border-white/50 rounded-3xl shadow-sm hover:shadow-lg transition-all h-full"
                style={{ transform: "translateZ(30px)" }}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-heading text-xl font-bold text-blue-900">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-900/80">{f.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
