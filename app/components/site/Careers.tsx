"use client";

import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Clock3,
  MapPin,
  GraduationCap,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { GeometricBackground } from "./GeometricBackground";

type Job = {
  status: string;
  title: string;
  dept: string;
  location: string;
  type: string;
  desc: string;
  requirements: string[];
  responsibilities: string[];
};

const JOBS: Job[] = [
  {
    status: "Segera",
    title: "Checker Gudang",
    dept: "Gudang & Penyaluran",
    location: "Bekasi",
    type: "Full Time",
    desc: "Bertanggung jawab memastikan akurasi jumlah dan kondisi barang keluar-masuk gudang.",
    requirements: [
      "Pria / Wanita (20 - 30 Tahun)",
      "Pendidikan Minimal SMA/SMK - S1",
      "Mampu bekerjasama dalam tim",
      "Jujur, Disiplin & Bertanggung Jawab",
    ],
    responsibilities: [
      "Menghitung barang yang akan dimuat ke armada",
      "Mengatur antrian armada yang akan muat",
    ],
  },
  {
    status: "Segera",
    title: "Admin Gudang (PIC)",
    dept: "Distribusi Penyaluran",
    location: "Kuningan",
    type: "Full Time",
    desc: "Mengelola administrasi stok, dokumen pengiriman, dan koordinasi dengan tim operasional.",
    requirements: [
      "Pria / Wanita (20 - 30 Tahun)",
      "Pendidikan Minimal SMA/SMK - S1",
      "Pengalaman mengoperasikan komputer (MS Office/Excel)",
      "Jujur & Disiplin",
    ],
    responsibilities: [
      "Monitoring proses pendistribusian",
      "Memeriksa dokumen surat jalan",
      "Laporan harian gudang",
    ],
  },
  {
    status: "Segera",
    title: "Driver Armada",
    dept: "Operasional",
    location: "Nasional",
    type: "Kontrak",
    desc: "Mengemudikan armada perusahaan untuk pengiriman antar kota dengan disiplin keselamatan tinggi.",
    requirements: [
      "Pria, usia maks. 45 tahun",
      "Memiliki SIM B1 / B2 Umum aktif",
      "Pengalaman truk minimal 1 tahun",
      "Memahami rute pengiriman",
    ],
    responsibilities: [
      "Mengantar produk sesuai jadwal",
      "Menjaga suhu muatan",
      "Perawatan harian kendaraan",
    ],
  },
];

const WA_NUMBER = "6282341276658";

export function Careers() {
  const [selected, setSelected] = useState<Job | null>(null);

  return (
    <section id="karir" className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          title="Lowongan Kerja"
          subtitle="Bergabunglah bersama PT Delapan Delapan Logistics dan tumbuh bersama kami."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {JOBS.map((job, i) => (
            <Reveal key={job.title} delay={i * 120} className={i === 2 ? "md:col-span-2" : ""}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-primary/10">
                {/* <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100" /> */}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-accent">
                  {/* <span className="h-1.5 w-1.5 animate-shimmer rounded-full bg-accent" /> */}
                  {job.status}
                </span>
                <h3 className="mt-3 text-lg font-extrabold uppercase text-brand">{job.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{job.desc}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-accent" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5 text-accent" /> {job.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-accent" /> {job.dept}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelected(job)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand transition-colors hover:text-accent"
                  >
                    Lihat Detail
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl overflow-hidden border-0 p-0 rounded-3xl">
          {selected && <JobFlyer job={selected} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function JobFlyer({ job }: { job: Job }) {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo Admin 88 Logistics, saya ingin melamar posisi *${job.title}* (${job.dept}).`,
  )}`;

  return (
    <div className="flex flex-col bg-card">
      <div className="bg-brand p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-size:24px_24px" />
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white mb-4">
          We're Hiring
        </span>
        <div className="text-xs font-semibold uppercase tracking-widest text-white/70">
          {job.dept}
        </div>
        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-white">{job.title}</h3>
        <div className="mt-6 flex gap-3 text-xs">
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5" /> {job.location}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <Clock3 className="h-3.5 w-3.5" /> {job.type}
          </span>
        </div>
      </div>

      <div className="p-8 space-y-6">
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
            Deskripsi
          </h4>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{job.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
              Kualifikasi
            </h4>
            <ul className="mt-3 space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="flex gap-2 text-sm text-foreground/80">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" /> {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
              Tanggung Jawab
            </h4>
            <ul className="mt-3 space-y-2">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex gap-2 text-sm text-foreground/80">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" /> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-muted/30 p-6">
        <Button asChild size="lg" className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white">
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            Lamar via WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
