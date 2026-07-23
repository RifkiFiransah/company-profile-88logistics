"use client";

import { TruckIcon, PhoneForwarded, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useMotionTemplate, useSpring, useTransform } from "framer-motion";

const heroTruck = "/img/cars/hero-truck.jpg";
const kantorArmada = "/img/backgrounds/kantorarmada.png";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]), springConfig);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left - width / 2;
    const mouseYVal = e.clientY - rect.top - height / 2;
    mouseX.set(mouseXVal);
    mouseY.set(mouseYVal);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-28 md:pt-32 lg:pt-36 pb-12 lg:pb-20"
    >
      {/* Decorative curved accents */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-64 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] text-primary-dark md:text-5xl lg:text-6xl">
            Solusi Logistik,
            <br />
            Transportasi & <span className="text-accent">Cold Storage</span> Terpercaya
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            PT. DELAPAN DELAPAN LOGISTICS didirikan untuk mengatasi pekerjaan distribusi khusus yang
            membutuhkan solusi yang dapat diatur. Dengan organisasi yang independen perusahan dapat
            mengembangkan berbagai pekerjaan distribusi dengan tepat. lebih dari 10 tahun bergerak
            dalam layanan transportasi yang berkaitan dengan program Perum BULOG.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-blue-900 px-8 py-6 text-lg hover:bg-blue-800 transition-all hover:scale-105"
            >
              <a href="#layanan">
                Lihat Layanan <TruckIcon className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-orange-500 px-8 py-6 text-lg text-orange-600 hover:bg-orange-500 hover:text-white transition-all hover:scale-105"
            >
              <a href="#kontak">
                Hubungi Kami <PhoneForwarded className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 1000,
          }}
        >
          <div
            className="absolute -right-6 -top-6 hidden h-full w-full rounded-[3rem] bg-primary/90 lg:block"
            style={{ transform: "translateZ(-10px)" }}
          />
          <div
            className="absolute -bottom-6 right-8 hidden h-24 w-24 rounded-full bg-accent lg:block"
            style={{ transform: "translateZ(-20px)" }}
          />
          <div
            className="relative overflow-hidden rounded-4xl shadow-card ring-1 ring-black/5"
            style={{ transform: "translateZ(20px)" }}
          >
            <img
              src={kantorArmada}
              alt="Kantor dan Armada PT. Delapan Delapan Logistics"
              width={1400}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
