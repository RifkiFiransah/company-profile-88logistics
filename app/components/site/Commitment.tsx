"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Clock, CheckCircle2, ShieldCheck, Route } from "lucide-react";
import { GeometricBackground } from "./GeometricBackground";
import { Reveal } from "./Reveal";

const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-5, 5]), springConfig);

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
    <section className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-brand tracking-tight md:text-4xl">
            KOMITMEN KAMI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item, i) => (
            <Reveal key={i} delay={i * 120}>
              <TiltCard>
                <div
                  className="group flex flex-col h-full rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-2xl hover:shadow-brand/10 "
                  style={{ transform: "translateZ(30px)" }}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h4 className="mb-3 font-bold text-lg text-brand group-hover:text-accent transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground grow">{item.desc}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
