"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eye, Target } from "lucide-react";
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

export function VisionMission() {
  return (
    <section className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* <BackgroundOrnaments /> */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-200/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-200/30 rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl font-extrabold text-blue-900 tracking-tight">
            VISI & MISI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 bg-orange-500 rounded-full" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 perspective-[1000px]">
          {/* Vision Card */}
          <TiltCard>
            <div
              className="bg-white/60 backdrop-blur-xl p-8 border border-white/50 rounded-3xl shadow-sm hover:shadow-lg transition-shadow h-full"
              style={{ transform: "translateZ(30px)" }}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 border border-blue-100 text-blue-900">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Vision</h3>
              <p className="text-blue-900/80 text-lg leading-relaxed">
                Menjadi Perusahaan Logistik Dengan Mengadopsi "Modern Supply Chain Management" yang
                Terpercaya dan Dapat Diandalkan.
              </p>
            </div>
          </TiltCard>

          {/* Mission Card */}
          <TiltCard>
            <div
              className="bg-white/60 backdrop-blur-xl p-8 border border-white/50 rounded-3xl shadow-sm hover:shadow-lg transition-shadow h-full"
              style={{ transform: "translateZ(30px)" }}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 border border-blue-100 text-blue-900">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Mission</h3>
              <p className="text-blue-900/80 text-lg leading-relaxed mb-6">
                Meningkatkan Nilai Perusahaan dan Mengembangkan Kekuatan Serta Daya Saing Perusahaan
                dengan Meningkatkan Kinerja Organisasi dan Sumber Daya Manusia.
              </p>
              <ul className="space-y-3">
                {[
                  "Meningkatkan Mutu Pelayanan Terhadap Para Pelanggan.",
                  "Mengoptimalkan Nilai Perusahaan dan Kontribusi Terhadap Negara, Pemegang Saham serta Tanggung Jawab Sosial.",
                  "Memberikan Pelayanan dengan Sikap Profesional dan Memenuhi Standar Kesehatan dan Keselamatan Kerja.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-blue-900/70">
                    <span className="text-blue-900 font-bold">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
