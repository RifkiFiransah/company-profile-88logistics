import { Boxes, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const socials = [Instagram, Facebook, Linkedin, Youtube];
import { Logo } from "@/components/site/Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-deep py-14 text-primary-foreground">
      <div className="geo-grid pointer-events-none absolute inset-0 animate-grid-pan opacity-15 invert" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2.5">
            {/* <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Boxes className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight">
                PT DELAPAN DELAPAN
              </span>
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-accent">
                Logistics
              </span>
            </span> */}
            <a href="/" className="group">
              <Logo variant="dark" />
            </a>
          </div>
          <h3 className="mt-6 text-xl font-extrabold">Terhubung Dengan Kami</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Penyedia jasa logistik terintegrasi untuk distribusi darat, pergudangan, dan rantai
            dingin di seluruh Indonesia.
          </p>
          <div className="mt-5 flex gap-2.5">
            {socials.map((Icon, i) => (
              <a
                key={i}
                href="#beranda"
                aria-label="Media sosial 88 Logistics"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary-foreground/25 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:justify-self-end">
          <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-accent">
            {/* <span className="h-1.5 w-1.5 rounded-full bg-accent" /> */}
            Kantor Kami
          </h4>
          <address className="mt-4 space-y-1.5 text-sm not-italic leading-relaxed text-primary-foreground/75">
            <p>PT. Delapan Delapan Logistics &mdash; Kantor Pusat</p>
            <p>Jl. Pamas, Sidaraja, Kec. Ciawigebang,</p>
            <p>Kabupaten Kuningan, Jawa Barat 45591</p>
            <p className="pt-2">Tel: (+62) 823-4127-6658</p>
            <p>Email: delapandelapanlogistics@gmail.com</p>
          </address>
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-primary-foreground/15 px-5 pt-6 text-xs text-primary-foreground/60">
        <p>
          &copy; {new Date().getFullYear()} PT Delapan Delapan Logistics. Seluruh hak cipta
          dilindungi.
        </p>
        <nav className="flex gap-4">
          <a href="#tentang" className="transition-colors hover:text-accent">
            Tentang Kami
          </a>
          <a href="#layanan" className="transition-colors hover:text-accent">
            Layanan
          </a>
          <a href="#portofolio" className="transition-colors hover:text-accent">
            Portofolio
          </a>
          <a href="#mitra" className="transition-colors hover:text-accent">
            Mitra
          </a>
          <a href="#karir" className="transition-colors hover:text-accent">
            Karir
          </a>
        </nav>
      </div>
    </footer>
  );
}
