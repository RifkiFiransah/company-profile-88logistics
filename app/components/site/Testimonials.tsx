"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GeometricBackground } from "./GeometricBackground";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Operational Manager",
    company: "PT. BGR",
    quote: "Distribusi beras tepat waktu dan sangat profesional dalam penanganan.",
    initial: "B",
  },
  {
    name: "Supply Chain Head",
    company: "Bulog",
    quote: "Sistem tracking real-time mereka sangat membantu koordinasi di lapangan.",
    initial: "BL",
  },
  {
    name: "Logistics Manager",
    company: "Pos Indonesia",
    quote: "Layanan logistik yang sangat handal dan efisien untuk operasional kami.",
    initial: "PI",
  },
  {
    name: "Project Director",
    company: "BPBD",
    quote: "Respon cepat dan komitmen tinggi dalam mendukung tugas kemanusiaan.",
    initial: "BP",
  },
  {
    name: "Operations Head",
    company: "PT. Wonokoyo",
    quote: "Mitra logistik yang dapat diandalkan untuk menjaga kualitas produk kami.",
    initial: "W",
  },
  {
    name: "Finance Manager",
    company: "PT. Sido Agung",
    quote: "Proses administrasi dan operasional sangat transparan dan efisien.",
    initial: "SA",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Apa Kata Klien Kami" />

        <div className="mt-12 overflow-hidden">
          <div
            className="relative flex transition-all duration-700 ease-in-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, slideIdx) => (
              <div key={slideIdx} className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-full">
                {testimonials.slice(slideIdx * 3, slideIdx * 3 + 3).map((t, i) => (
                  <div
                    key={i}
                    className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm"
                  >
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <blockquote className="grow text-sm leading-relaxed text-muted-foreground italic">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="mt-8 border-t border-border pt-6 flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
                        {t.initial}
                      </div>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-extrabold text-brand">
                          {t.name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {t.company}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "h-2 w-2 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-accent" : "bg-primary/25",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
