"use client";

import { useCountUp } from "@/hooks/use-reveal";
import { GeometricBackground } from "./GeometricBackground";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

function Counter({
  value,
  suffix = "",
  locale = false,
}: {
  value: number;
  suffix?: string;
  locale?: boolean;
}) {
  const { ref, value: current } = useCountUp(value);
  return (
    <span ref={ref}>
      {locale ? current.toLocaleString("id-ID") : current}
      {suffix}
    </span>
  );
}

const pillars = [
  { value: 1, suffix: "", label: "Kantor Pusat" },
  { value: 7, suffix: "+", label: "Kantor Cabang" },
  { value: 290, suffix: "+", label: "Armada" },
  { value: 99, suffix: "+", label: "Mitra Kerja" },
];

const volumes = [
  { label: "Total Tonase Diantar", value: 81466968, unit: "Kg" },
  { label: "Pengiriman Diselesaikan", value: 11500, unit: "Trip" },
  { label: "Kapasitas Gudang", value: 8500000, unit: "Kg" },
];

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-24 pt-32 md:pb-32 md:pt-40">
      <span className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 animate-drift rounded-full bg-accent/10 blur-3xl" />

      <GeometricBackground variant="test" />

      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Sekilas 88 Logistics" />

        <Reveal
          delay={120}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary-foreground/15 shadow-2xl shadow-primary/25 md:grid-cols-4"
        >
          {pillars.map((p) => (
            <div
              key={p.label}
              className="group bg-primary px-6 py-8 text-center transition-colors duration-300 hover:bg-brand-deep"
            >
              <span className="block text-3xl font-extrabold text-primary-foreground sm:text-4xl">
                <Counter value={p.value} suffix={p.suffix} />
              </span>
              <span className="mt-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
                {p.label}
              </span>
              <span className="mx-auto mt-3 block h-0.5 w-0 bg-accent transition-all duration-500 group-hover:w-10" />
            </div>
          ))}
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {volumes.map((v, i) => (
            <Reveal key={v.label} delay={180 + i * 110}>
              <div className="group relative overflow-hidden rounded-2xl bg-accent px-6 py-6 text-center shadow-lg shadow-accent/25 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-foreground/10 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-accent-foreground/80">
                  {v.label}
                </span>
                <span className="relative mt-2 block text-2xl font-extrabold text-accent-foreground sm:text-3xl">
                  <Counter value={v.value} locale />
                  <span className="ml-1 text-sm font-bold">{v.unit}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
