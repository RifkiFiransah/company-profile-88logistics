"use client";

import { Facebook, Instagram, Linkedin, Youtube, Twitter, MapPin } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white/85">
      {/* Decorative overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 70% 60%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left: Terhubung dengan Kami */}
          <div>
            <Logo variant="light" />
            <h3 className="mt-6 font-heading text-3xl font-extrabold text-white md:text-4xl">
              Terhubung Dengan Kami
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { Icon: Twitter, label: "Twitter" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all hover:scale-110 hover:bg-accent hover:ring-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed">
              Jadilah bagian dari jaringan logistik nasional yang menghubungkan bisnis Anda ke
              seluruh penjuru Indonesia dengan aman, cepat, dan terpercaya.
            </p>
          </div>

          {/* Right: Kantor Kami */}
          <div className="md:pl-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <h4 className="font-heading text-2xl font-extrabold text-white">Kantor Kami</h4>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              PT. Delapan Delapan Logistics — Kantor Pusat <br />
              Jl. Pamas, Sidaraja, Kec. Ciawigebang, <br />
              Kabupaten Kuningan, Jawa Barat, 45591
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Tel: (+62) 823-4127-6658 <br />
              Email: delapandelapanlogistics@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/10 pt-8 text-sm font-medium text-white/85">
          {[
            ["Tentang Kami", "#tentang"],
            ["Layanan", "#layanan"],
            ["Armada", "#armada"],
            ["Mitra", "#mitra"],
            ["Karir", "#karir"],
            ["Kontak", "#kontak"],
          ].map(([label, href]) => (
            <a key={label} href={href} className="transition-colors hover:text-accent">
              {label}
            </a>
          ))}
        </div>

        <div className="mt-8 text-center text-xs text-white/60">
          © {new Date().getFullYear()} PT. Delapan Delapan Logistics. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
