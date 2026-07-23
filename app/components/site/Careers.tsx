"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowRight, GraduationCap, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Logo } from "@/components/site/Logo";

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

type Job = {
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
    title: "Checker Gudang",
    dept: "Gudang & Penyaluran",
    location: "Jawa Barat/ DKI / Banten",
    type: "Full-time",
    desc: "Bertanggung jawab memastikan jumlah tonase jumlah dan kualitas barang sesuai standar sebelum distribusi.",
    requirements: [
      "Pria / Wanita (20 - 30 Tahun)",
      "Pendidikan Minimal. SMA/SMK - S1",
      "Mampu bekerjasama Tim",
      "Bersifat Jujur, Disiplin & Bertanggung Jawab",
      "SIAP DI TEMPATKAN DI DAERAH JAWA BARAT/ DKI / BANTEN",
    ],
    responsibilities: [
      "Menghitung barang yang akan dimuat ke armada",
      "Mengatur antrian armada yang akan muat",
      "Mengarahkan driver terkait pengambilan foto bukti muat, bongkar dan dokumen LPP untuk diupload ke aplikasi Banpang Mobile",
    ],
  },
  {
    title: "Admin Gudang (PIC)",
    dept: "Distribusi",
    location: "Jawa Barat/ DKI / Banten",
    type: "Full-time",
    desc: "Mempersiapkan dokumen surat jalan, LPP, dan dokumen pendukung lainnya untuk distribusi barang.",
    requirements: [
      "Pria / Wanita (20 - 30 Tahun)",
      "Pendidikan Minimal. SMA/SMK - S1",
      "Memiliki pengalaman Mengoprasikan komputer. Aplikasi Gudang, MSoffice, Excel",
      "Mempunyai Laptop / Tablet sendiri",
      "Bersifat Jujur & Disiplin Dan Dapat Berkomunikasi dengan baik",
    ],
    responsibilities: [
      "Monitoring proses pendistribusian meliputi persiapan muat, dan upload proses pada aplikasi pendistribusian",
      "Memeriksa dokumen yang dibawa oleh driver sebelum berangkat ke lokasi distribusi",
      "Mencatat laporan kekurangan dan atau kerusakan barang yang didistribusikan dibuktikan dengan BA Bongkar dan Foto",
    ],
  },
  {
    title: "Driver Armada",
    dept: "Operasional",
    location: "Kuningan, Jawa Barat",
    type: "Full-time",
    desc: "Mengoperasikan armada dengan box pendingin untuk distribusi cold chain lintas kota.",
    requirements: [
      "Pria, usia maks. 45 tahun",
      "Memiliki SIM B1 / B2 Umum aktif",
      "Berpengalaman sebagai driver truk minimal 1 tahun ",
      "Memahami rute pengiriman dalam dan luar kota",
      "Sehat jasmani & rohani",
    ],
    responsibilities: [
      "Mengantar produk sesuai jadwal & rute",
      "Menjaga suhu muatan tetap stabil",
      "Perawatan harian kendaraan",
    ],
  },
  // {
  //   title: "Fleet Maintenance Technician",
  //   dept: "Teknik Armada",
  //   location: "Cikarang, Jawa Barat",
  //   type: "Full-time",
  //   desc: "Melakukan perawatan berkala dan perbaikan armada untuk memastikan kesiapan operasional.",
  //   requirements: [
  //     "Pendidikan min. SMK Otomotif / Mesin",
  //     "Pengalaman min. 2 tahun sebagai mekanik truk",
  //     "Memahami sistem pendingin (reefer) menjadi nilai plus",
  //     "Bersedia on-call",
  //   ],
  //   responsibilities: [
  //     "Perawatan preventif & perbaikan armada",
  //     "Diagnosa kerusakan mesin & pendingin",
  //     "Membuat laporan kondisi kendaraan",
  //   ],
  // },
];

const WA_NUMBER = "6282341276658"; // ganti dengan nomor Admin resmi

export function Careers() {
  const [selected, setSelected] = useState<Job | null>(null);

  return (
    <section id="karir" className="bg-white py-20" data-aos="fade-up">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-8">
          <h2 className="font-heading text-4xl font-extrabold text-blue-900">LOWONGAN KERJA</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-accent" />
          <p className="mt-6 max-w-2xl text-lg text-gray-600 leading-relaxed">
            Bergabunglah bersama tim 88 Logistics dan jadi bagian dari perjalanan distribusi
            Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 perspective-[1000px]">
          {JOBS.map((job) => (
            <TiltCard key={job.title}>
              <button
                type="button"
                onClick={() => setSelected(job)}
                className="group flex flex-col justify-between border border-gray-100 bg-gray-50 p-8 text-left transition-all hover:border-red-100 hover:shadow-sm h-full"
                style={{ transform: "translateZ(30px)" }}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                    <Briefcase className="h-4 w-4" />
                    {job.dept}
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold uppercase text-gray-900 group-hover:text-accent">
                    {job.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{job.desc}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6">
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-accent" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-accent" /> {job.type}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-gray-900 group-hover:text-accent">
                    Lihat Detail <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </TiltCard>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-lg overflow-hidden border-0 p-0 sm:rounded-2xl">
          {selected && <JobFlyer job={selected} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function JobFlyer({ job }: { job: Job }) {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo Admin 88 Logistics, saya ingin melamar posisi *${job.title}* (${job.dept}). Mohon informasi lebih lanjut mengenai proses seleksi. Terima kasih.`,
  )}`;

  return (
    <div className="flex max-h-[90vh] flex-col bg-card">
      <DialogTitle className="sr-only">{job.title}</DialogTitle>

      {/* Pamflet Header */}
      <div className="relative overflow-hidden bg-linear-to-br from-primary-dark via-primary to-primary-dark px-6 py-8 text-white">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-size-[18px_18px]" />
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <Logo variant="light" />
            <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent-foreground">
              We're Hiring
            </span>
          </div>

          <div className="mt-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {job.dept}
            </div>
            <h3 className="mt-2 font-heading text-2xl font-extrabold leading-tight md:text-3xl">
              {job.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">
                <MapPin className="h-3.5 w-3.5" /> {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">
                <Clock className="h-3.5 w-3.5" /> {job.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="overflow-y-auto px-6 py-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{job.desc}</p>

        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-accent" />
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-dark">
              Kualifikasi
            </h4>
          </div>
          <ul className="space-y-2">
            {job.requirements.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-accent" />
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-dark">
              Tanggung Jawab
            </h4>
          </div>
          <ul className="space-y-2">
            {job.responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border-t border-border bg-muted/40 px-6 py-4">
        <Button
          asChild
          size="lg"
          className="w-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:bg-[#1ebe57]"
        >
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="mr-2 h-5 w-5" />
            Lamar via WhatsApp
          </a>
        </Button>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Anda akan diarahkan ke chat WhatsApp Admin 88 Logistics
        </p>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
