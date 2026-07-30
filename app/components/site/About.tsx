import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
const companyTeam = "/img/teams/3.png";

const points = [
  "Legalitas lengkap & tersertifikasi",
  "SDM berpengalaman di bidang logistik",
  "Sistem pelacakan pengiriman realtime",
  "Armada terawat dengan perawatan berkala",
];

export function About() {
  return (
    <section id="tentang" className="relative overflow-hidden py-24">
      <span className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 animate-drift rounded-full bg-primary/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal from="left" className="relative">
          <span className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl border-2 border-accent/40" />
          <div className="group relative overflow-hidden rounded-2xl border-4 border-card shadow-2xl shadow-primary/20">
            <img
              src={companyTeam}

              alt="Tim PT Delapan Delapan Logistics di depan kantor pusat"
              width={900}
              height={700}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1200 group-hover:scale-105"
            />
          </div>
          <span className="absolute -bottom-5 -right-3 rounded-xl bg-primary px-5 py-3 text-center text-primary-foreground shadow-xl">
            <span className="block text-xl font-extrabold leading-none">10+</span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-widest">
              Tahun Melayani
            </span>
          </span>
        </Reveal>

        <Reveal from="right">
          <span className="inline-block rounded-md bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent-foreground">
            Tentang Kami
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-primary sm:text-3xl">
            Perjalanan PT. Delapan Delapan Logistics
          </h2>
          <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Berawal dari PB. H Mukti yang berdiri tahun 1996 sebagai sarana penunjang pengiriman
            beras di Kabupaten Kuningan, kini kami berkembang menjadi grup usaha 88 Logistics dengan
            5 unit bisnis dan lebih dari 250 unit armada. PT. Delapan Delapan Logistics didirikan
            untuk menangani pekerjaan distribusi khusus lintas provinsi dengan solusi yang
            terintegrasi dan dapat diandalkan.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <li
                key={p}
                className="flex items-start gap-2.5 text-sm font-medium text-foreground/80 transition-transform duration-300 hover:translate-x-1"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
                {p}
              </li>
            ))}
          </ul>

          <a
            href="#layanan"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Selengkapnya
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
