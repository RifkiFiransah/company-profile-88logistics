"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { GeometricBackground } from "./GeometricBackground";
import { Reveal } from "./Reveal";

const fields = [
  { name: "nama", label: "Nama Lengkap", type: "text" },
  { name: "perusahaan", label: "Perusahaan", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "telepon", label: "No. Telepon", type: "tel" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-brand-deep py-28 text-primary-foreground"
    >
      <GeometricBackground variant="dark" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-2">
        <Reveal from="left">
          <h2 className="text-2xl font-extrabold leading-tight text-primary-foreground sm:text-3xl">
            Hubungi Kami Sekarang
          </h2>
          <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/70">
            Siap untuk mengoptimalkan logistik bisnis Anda? Tim kami siap membantu memberikan solusi
            terbaik untuk kebutuhan distribusi Anda.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              {
                icon: Phone,
                label: "Telepon",
                value: "(+62) 823-4127-6658",
              },
              {
                icon: Mail,
                label: "Email",
                value: "delapandelapanlogistics@gmail.com",
              },
              {
                icon: MapPin,
                label: "Alamat Kantor",
                value:
                  "Jl. Pamas, Sidaraja, Kec. Ciawigebang Kabupaten Kuningan, Jawa Barat, 45591",
              },
            ].map((c) => (
              <li key={c.label} className="group flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                  <c.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-widest text-accent">
                    {c.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-primary-foreground/85">
                    {c.value}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal from="right">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-primary-foreground/10 bg-card p-7 shadow-2xl"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className="relative">
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    required
                    placeholder=" "
                    className="peer w-full rounded-lg border border-border bg-background px-3.5 pb-2 pt-5 text-sm text-foreground outline-none transition-all duration-300 focus:border-accent focus:ring-2 focus:ring-accent/25"
                  />
                  <label
                    htmlFor={f.name}
                    className="pointer-events-none absolute left-3.5 top-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:text-[0.7rem] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent"
                  >
                    {f.label}
                  </label>
                </div>
              ))}
            </div>

            <div className="relative mt-5">
              <textarea
                id="pesan"
                name="pesan"
                rows={4}
                required
                placeholder=" "
                className="peer w-full resize-none rounded-lg border border-border bg-background px-3.5 pb-2 pt-5 text-sm text-foreground outline-none transition-all duration-300 focus:border-accent focus:ring-2 focus:ring-accent/25"
              />
              <label
                htmlFor="pesan"
                className="pointer-events-none absolute left-3.5 top-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:text-[0.7rem] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent"
              >
                Pesan Anda
              </label>
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {sent ? "Terima Kasih!" : "Kirim Pesan"}
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </button>
            {sent && (
              <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
                Pesan Anda tercatat. Tim kami akan segera menghubungi.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
