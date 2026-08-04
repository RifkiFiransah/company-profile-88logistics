"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { GeometricBackground } from "./GeometricBackground";

const svcProject = "/img/backgrounds/salur.png";
const svcTransport = "/img/backgrounds/1.png";
const svc3pl = "/img/illustrations/warehouse.png";
const svcCold = "/img/illustrations/ac.png";
const svcWarehouse = "/img/illustrations/cstorage.png";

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

const services = [
  {
    title: "Project Logistics",
    image: svcProject,
    desc: "Penanganan kargo proyek dan alat berat dengan perencanaan rute serta perizinan menyeluruh.",
  },
  {
    title: "Transportasi Darat",
    image: svcTransport,
    desc: "Pengiriman antar kota dan antar pulau dengan armada beragam kapasitas dan pemantauan GPS.",
  },
  {
    title: "Third Party Logistics (3PL)",
    image: svc3pl,
    desc: "Outsourcing rantai pasok lengkap mulai dari inbound, penyimpanan, hingga distribusi akhir.",
  },
  {
    title: "Cold Logistics",
    image: svcCold,
    desc: "Cold storage dan reefer truck dengan pengendalian suhu hingga -20°C.",
  },
  {
    title: "Warehouse Logistics",
    image: svcWarehouse,
    desc: "Gudang modern dengan sistem racking, manajemen inventori, dan pengawasan 24 jam.",
  },
];

export function Services() {
  return (
    <section
      id="layanan"
      className="relative isolate overflow-hidden bg-white pb-24 pt-32 md:pb-32 md:pt-20"
    >
      <span className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 animate-drift rounded-full bg-accent/10 blur-3xl" />
      <GeometricBackground variant="section" className="opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          title="Layanan Kami"
          subtitle="Lima lini layanan yang saling terhubung untuk menjaga rantai pasok Anda bergerak tanpa henti."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <TiltCard>
                <article
                  className="group relative h-64 overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/25"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1400 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-deep via-brand-deep/55 to-transparent transition-opacity duration-500 group-hover:from-brand-deep group-hover:via-brand-deep/75" />
                  <span className="absolute right-4 top-4 rounded-lg bg-accent px-2.5 py-1 text-[0.65rem] font-extrabold text-accent-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-lg font-extrabold uppercase tracking-wide text-primary-foreground">
                      {s.title}
                    </h3>
                    <span className="mt-2 block h-0.5 w-8 bg-accent transition-all duration-500 group-hover:w-16" />
                    <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-primary-foreground/85 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                      {s.desc}
                    </p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
