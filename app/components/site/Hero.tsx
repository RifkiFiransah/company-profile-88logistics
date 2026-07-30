"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone, ShieldCheck, Snowflake, Truck } from "lucide-react";
import { GeometricBackground } from "./GeometricBackground";
const heroFleet = "/img/backgrounds/kantorarmada.png";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onMove = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setPointer({
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      });
    };
    const onScroll = () => setScrollY(window.scrollY);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const parallax = (depth: number) => ({
    transform: `translate3d(${pointer.x * depth * 26}px, ${
      pointer.y * depth * 20 + scrollY * depth * -0.06
    }px, 0)`,
  });

  const words = ["Solusi Logistik,", "Transportasi &"];

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-linear-to-b from-brand-soft/60 via-background to-background pb-24 pt-32 md:pb-32 md:pt-40"
    >
      <div style={parallax(0.4)} className="absolute inset-0 -z-10">
        <GeometricBackground variant="hero" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent transition-all duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {/* <span className="h-1.5 w-1.5 animate-shimmer rounded-full bg-accent" /> */}
            Sejak 1996 Melayani Indonesia
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-primary sm:text-5xl xl:text-6xl">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <span
                  className="block transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transitionDelay: `${120 + i * 110}ms`,
                    transform: mounted ? "translateY(0)" : "translateY(105%)",
                    opacity: mounted ? 1 : 0,
                  }}
                >
                  {w}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <span
                className="block text-accent transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"

                style={{
                  transitionDelay: "340ms",
                  transform: mounted ? "translateY(0)" : "translateY(105%)",
                  opacity: mounted ? 1 : 0,
                }}
              >
                Cold Storage
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"

                style={{
                  transitionDelay: "450ms",
                  transform: mounted ? "translateY(0)" : "translateY(105%)",
                  opacity: mounted ? 1 : 0,
                }}
              >
                Terpercaya
              </span>
            </span>
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground transition-all duration-700"
            style={{
              transitionDelay: "560ms",
              transform: mounted ? "translateY(0)" : "translateY(16px)",
              opacity: mounted ? 1 : 0,
            }}
          >
            PT. DELAPAN DELAPAN LOGISTICS didirikan untuk mengatasi pekerjaan distribusi khusus yang
            membutuhkan solusi yang dapat diatur. Dengan organisasi yang independen perusahan dapat
            mengembangkan berbagai pekerjaan distribusi dengan tepat. lebih dari 10 tahun bergerak
            dalam layanan transportasi yang berkaitan dengan program pendistribusian.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-3 transition-all duration-700"
            style={{
              transitionDelay: "660ms",
              transform: mounted ? "translateY(0)" : "translateY(16px)",
              opacity: mounted ? 1 : 0,
            }}
          >
            <a
              href="#layanan"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-primary/35"
            >
              Lihat Layanan
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#kontak"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-accent px-6 py-3.5 text-sm font-bold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground"
            >
              <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              Hubungi Kami
            </a>
          </div>

          <ul
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-muted-foreground transition-all duration-700"
            style={{
              transitionDelay: "760ms",
              opacity: mounted ? 1 : 0,
            }}
          >
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-accent" /> Armada Nasional
            </li>
            <li className="flex items-center gap-2">
              <Snowflake className="h-4 w-4 text-primary" /> Cold Chain -10&deg;C
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" /> Kargo Terasuransi
            </li>
          </ul>
        </div>

        <div className="relative" style={parallax(-0.25)}>
          <div className="absolute -inset-4 -z-10 rounded-4xl bg-linear-to-tr from-primary/25 via-transparent to-accent/25 blur-2xl" />
          <div
            className="group relative overflow-hidden rounded-4xl border-4 border-card shadow-2xl shadow-primary/20 transition-all duration-700"

            style={{
              transform: mounted ? "scale(1)" : "scale(0.94)",
              opacity: mounted ? 1 : 0,
              transitionDelay: "300ms",
            }}
          >
            <img
              src={heroFleet}

              alt="Armada truk PT Delapan Delapan Logistics di depan gudang distribusi"
              width={1280}
              height={960}
              className="h-full w-full object-cover transition-transform duration-1200 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-brand-deep/45 via-transparent to-transparent" />
          </div>

          <div
            className="absolute -bottom-6 -left-4 flex animate-float-mid items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-xl sm:-left-8"
            style={{ animationDuration: "7s" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent">
              <Truck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-none text-primary">290+</span>
              <span className="text-xs font-semibold text-muted-foreground">Armada Aktif</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
