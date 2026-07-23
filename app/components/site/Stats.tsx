"use client";

import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { BackgroundOrnaments } from "./BackgroundOrnaments";

const MAIN_STATS = [
  { value: "1", label: "Kantor Pusat" },
  { value: "7+", label: "Kantor Cabang" },
  { value: "290+", label: "Armada" },
  { value: "99+", label: "Mitra Bisnis" },
];

const HIGHLIGHTS = [
  { title: "Total Pengiriman 2026", value: "81466968", unit: "Ton" },
  { title: "Kapasitas Cold Storage", value: "11500", unit: "Ton" },
  { title: "Distribusi Bulan Ini", value: "8500000", unit: "Ton" },
];

function Counter({ value, unit = "" }: { value: string; unit?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { duration: 5000, bounce: 0 });
  const display = useTransform(spring, (current) => Math.floor(current).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(parseInt(value));
    }
  }, [isInView, value, spring]);

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
      {unit && <span className="ml-1 text-base">{unit}</span>}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* <BackgroundOrnaments /> */}

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-4xl font-extrabold text-blue-900 tracking-tight">
            SEKILAS 88 LOGISTICS
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 bg-orange-500 rounded-full" />
        </div>

        <div className="mb-8 rounded-3xl bg-blue-900 backdrop-blur-xl px-8 py-12 shadow-2xl border border-white/10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {MAIN_STATS.map((s) => (
              <div key={s.label} className="text-center text-white">
                <div className="font-heading text-4xl font-extrabold">
                  <Counter value={s.value} />
                  {s.value.includes("+") && "+"}
                </div>
                <div className="mt-2 text-sm font-semibold uppercase tracking-wider opacity-90">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="rounded-3xl bg-orange-500 backdrop-blur-xl p-8 text-center shadow-sm border border-white/50"
            >
              <div className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {h.title}
              </div>
              <div className="mt-3 font-heading text-3xl font-extrabold text-white">
                <Counter value={h.value} unit={h.unit} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
