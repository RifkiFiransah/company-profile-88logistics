"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GeometricBackground } from "./GeometricBackground";
import { Reveal } from "./Reveal";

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

type FleetItem = {
  img: string;
  title: string;
  capacity: string;
  area: string;
  feature: string;
};

const FLEET: FleetItem[] = [
  {
    img: "/img/cars/cdd.png",
    title: "Colt Diesel Double Standard",
    capacity: "5 - 8 Ton",
    area: "Pulau Jawa",
    feature: "Box Pendingin",
  },
  {
    img: "/img/cars/CDDLONG.png",
    title: "Colt Diesel Double Long",
    capacity: "7 - 10 Ton",
    area: "Jawa - Bali",
    feature: "Box Pendingin",
  },
  {
    img: "/img/cars/ENGKEL.png",
    title: "Colt Diesel Engkel",
    capacity: "1 - 2 Ton",
    area: "Jabodetabek",
    feature: "Box Aluminium",
  },
  {
    img: "/img/cars/bg-tronton.png",
    title: "Tronton & Built up",
    capacity: "10 - 20 Ton",
    area: "Pulau Jawa",
    feature: "Box Aluminium",
  },
];

export function Fleet() {
  return (
    <section id="armada" className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-brand md:text-4xl tracking-tight">
            ARMADA KAMI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET.map((f, idx) => (
            <Reveal key={f.title} delay={idx * 110}>
              <TiltCard>
                <div
                  className="group border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:border-accent/40 hover:shadow-2xl hover:shadow-brand/10 h-full rounded-2xl"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <div className="aspect-4/3 overflow-hidden mb-6">
                    <img
                      src={f.img}
                      alt={f.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-brand mb-4">{f.title}</h3>
                  <dl className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex">
                      <dt className="w-20">Kapasitas</dt>
                      <dd className="font-medium text-foreground">: {f.capacity}</dd>
                    </div>
                    <div className="flex">
                      <dt className="w-20">Area</dt>
                      <dd className="font-medium text-foreground">: {f.area}</dd>
                    </div>
                    <div className="flex">
                      <dt className="w-20">Fitur</dt>
                      <dd className="font-medium text-foreground">: {f.feature}</dd>
                    </div>
                  </dl>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
