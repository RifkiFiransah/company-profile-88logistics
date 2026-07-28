"use client";

import { FormEvent, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
const contactBg = "/img/illustrations/contact-bg.jpg";
const contactArmada = "/img/backgrounds/kantor88.png";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const { scrollYProgress } = useScroll();
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.7]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Pesan terkirim. Tim kami akan segera menghubungi Anda.");
    }, 600);
  };

  return (
    <section id="kontak" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          style={{ scale: backgroundScale, opacity: backgroundOpacity }}
          className="h-full w-full"
        >
          <img
            src={contactArmada}
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-br from-primary-dark/95 via-primary/85 to-primary-dark/95" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:items-center">
        <div className="text-white">
          <h2 className="font-heading text-3xl font-extrabold md:text-4xl">
            Hubungi Kami Sekarang
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Siap untuk mengoptimalkan logistik bisnis Anda? Tim kami siap membantu memberikan solusi
            terbaik untuk kebutuhan distribusi Anda.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  Nomor Telepon
                </div>
                <div className="font-heading text-lg font-bold">(+62) 823-4127-6658</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  Alamat Kantor
                </div>
                <div className="font-heading text-lg font-bold leading-snug">
                  Jl. Pamas, Sidaraja, Kec. Ciawigebang
                  <br />
                  Kabupaten Kuningan, Jawa Barat, 45591
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl bg-card p-6 shadow-card ring-1 ring-white/10 md:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground">
                Nama Depan
              </label>
              <Input required placeholder="Nama Anda" className="mt-2" />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground">
                Nama Belakang
              </label>
              <Input placeholder="Nama Anda" className="mt-2" />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Alamat Email
            </label>
            <Input required type="email" placeholder="email@perusahaan.com" className="mt-2" />
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Pesan Anda
            </label>
            <Textarea
              required
              rows={4}
              placeholder="Bagaimana kami bisa membantu bisnis Anda?"
              className="mt-2 resize-none"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90"
            size="lg"
          >
            {loading ? "Mengirim..." : "Kirim Pesan"} <Mail className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}
