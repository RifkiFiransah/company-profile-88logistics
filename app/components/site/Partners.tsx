"use client";

import { GeometricBackground } from "./GeometricBackground";

const imagesRow1 = [
  "/img/clients/bgr.png",
  "/img/clients/BULOG.png",
  "/img/clients/jpl.png",
  "/img/clients/KuninganKab.png",
  "/img/clients/bpbd.jpg",
  "/img/clients/posindo.webp",
  "/img/clients/logo.svg",
];

const imagesRow2 = [
  "/img/clients/biosensor.jpg",
  "/img/clients/Interlink_Nusa_Niaga.png",
  "/img/clients/Poslog.png",
  "/img/clients/ptnhfinew.png",
  "/img/clients/sidoagung.png",
  "/img/clients/wonokoyo.png",
  "/img/clients/SUPER-UNGGAS.png",
];

const rows = [imagesRow1, imagesRow2];

export function Partners() {
  return (
    <section id="mitra" className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-brand md:text-4xl tracking-tight">
            MITRA KAMI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
          <p className="mt-4 text-muted-foreground">
            Dipercaya oleh perusahaan dan lembaga di berbagai sektor industri.
          </p>
        </div>

        <div className="space-y-12">
          {rows.map((images, rowIdx) => (
            <div
              key={rowIdx}
              className="group/marquee relative overflow-hidden"
              style={{
                maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
              }}
            >
              <div
                className={`flex w-max gap-16 py-4 ${rowIdx % 2 === 0 ? "animate-marquee" : "animate-marquee-reverse"} group-hover/marquee:[animation-play-state:paused]`}
              >
                {[...images, ...images].map((src, i) => (
                  <img
                    key={`${rowIdx}-${i}`}
                    src={src}
                    alt="Mitra"
                    className="h-16 w-auto shrink-0 object-contain grayscale transition-all duration-300 hover:grayscale-0 hover:scale-105"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
