import { Clock, ShieldCheck, Snowflake, UserCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const items = [
  {
    icon: Clock,
    title: "Tepat Waktu",
    desc: "Perencanaan rute dan penjadwalan yang disiplin memastikan barang tiba sesuai komitmen.",
  },
  {
    icon: ShieldCheck,
    title: "Aman & Terpercaya",
    desc: "Seluruh kargo diasuransikan dan dipantau realtime dari titik muat hingga tujuan.",
  },
  {
    icon: Snowflake,
    title: "Cold Chain System",
    desc: "Rantai dingin tanpa putus dengan monitoring suhu otomatis dan pencatatan digital.",
  },
  {
    icon: UserCheck,
    title: "Profesional",
    desc: "Tim berpengalaman dan bersertifikasi siap mendampingi kebutuhan logistik Anda.",
  },
];

export function Features() {
  return (
    <section className="relative overflow-hidden py-24">
      <span className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 animate-drift rounded-full bg-accent/10 blur-3xl" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-16 h-20 w-20 animate-float-slow text-primary/20"
        viewBox="0 0 100 100"
        fill="none"
      >
        <polygon points="50,4 93,27 93,73 50,96 7,73 7,27" stroke="currentColor" strokeWidth="3" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          title="Keunggulan Kami"
          subtitle="Empat alasan mengapa ratusan mitra mempercayakan distribusinya kepada kami."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-2xl hover:shadow-primary/15">
                <span className="absolute inset-x-0 top-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                  <item.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-5 text-base font-extrabold text-primary group-hover:text-accent-foreground transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
