import { GeometricBackground } from "./GeometricBackground";
import { Reveal } from "./Reveal";
import { MapPin, Calendar } from "lucide-react";

const PORTFOLIOS = [
  {
    title: "Distribusi Jagung Impor EX Brazil & Argentina",
    img: "/img/backgrounds/11.png",
    category: "PANGAN",
    location: "Surabaya",
    date: "2024",
  },
  {
    title: "Distribusi Bantuan Pemerintah Kabupaten Kuningan melalui PT. Mukti Rekso Abadi",
    img: "/img/illustrations/12.png",
    category: "SOSIAL",
    location: "Kuningan",
    date: "2024",
  },
  {
    title: "Distribusi bantuan sosial Provinsi Jawa Barat Tahap I di Kab. Kuningan",
    img: "/img/illustrations/13.png",
    category: "SOSIAL",
    location: "Cirebon",
    date: "2023",
  },
  {
    title: "Distribusi Bantuan Provinsi Jawa Barat Tahap II",
    img: "/img/backgrounds/18.png",
    category: "SOSIAL",
    location: "Jawa Barat",
    date: "2023",
  },
  {
    title: "Distribusi Bantuan Sosial Beras Kementrian Sosial RI oleh PT. BHANDA GRAHA REKSA",
    img: "/img/illustrations/15.png",
    category: "PANGAN",
    location: "Nasional",
    date: "2023",
  },
  {
    title: "Distribusi Bantuan Sosial Provinsi Jawa Barat Tahap III",
    img: "/img/backgrounds/8.png",
    category: "SOSIAL",
    location: "Jawa Barat",
    date: "2023",
  },
  {
    title: "Distribusi peralatan PT. PERTAMINA (Refinery Unit)",
    img: "/img/illustrations/19.png",
    category: "INDUSTRI",
    location: "Cirebon",
    date: "2023",
  },
  {
    title: "Distribusi Bantuan Beras PPKM (Perum Bulog) wilayah Jabar",
    img: "/img/backgrounds/14.png",
    category: "PANGAN",
    location: "Jawa Barat",
    date: "2022",
  },
  {
    title: "Distribusi Vaksinasi Provinsi Jawa Barat",
    img: "/img/backgrounds/test.png",
    category: "MEDIS",
    location: "Jawa Barat",
    date: "2022",
  },
  {
    title: "Distribusi rapid tes Kemenkes RI Melalui PT. SD BIOSENSOR",
    img: "/img/illustrations/17.png",
    category: "MEDIS",
    location: "Nasional",
    date: "2022",
  },
  {
    title: "Distribusi Bantuan Pangan Cadangan Beras Pemerintah Perum BULOG 2023 tahap 1",
    img: "/img/backgrounds/9.png",
    category: "PANGAN",
    location: "Jawa Barat",
    date: "2023",
  },
  {
    title: "Distribusi bantuan STUNTING Provinsi Jawa Barat",
    img: "/img/backgrounds/rapid.png",
    category: "SOSIAL",
    location: "Jawa Barat",
    date: "2023",
  },
  {
    title: "Distribusi Bantuan Pangan Cadangan Beras Pemerintah Perum BULOG 2023 tahap 3",
    img: "/img/backgrounds/salur.png",
    category: "PANGAN",
    location: "Jawa Barat",
    date: "2023",
  },
];

export function Portfolios({ showAll = false }) {
  const displayedPortfolios = showAll ? PORTFOLIOS : PORTFOLIOS.slice(0, 6);

  return (
    <section id="portofolio" className="relative isolate overflow-hidden bg-surface py-24">
      <GeometricBackground variant="section" className="opacity-40" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-brand md:text-4xl tracking-tight">
            PORTOFOLIO PROYEK KAMI
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedPortfolios.map((p, i) => (
            <Reveal key={i} delay={i * 110}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/10">
                <div className="relative h-64 w-full overflow-hidden rounded-xl mb-4">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="px-2 pb-2">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-brand mb-2 bg-brand/10 px-2 py-0.5 rounded">
                    LOGISTICS
                  </span>
                  <h3 className="font-extrabold text-brand text-lg leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                    Pengalaman proyek distribusi skala nasional untuk instansi pemerintah dan
                    korporasi.
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {!showAll && (
          <div className="text-center mt-16">
            <a
              href="/portfolios"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-all hover:bg-brand-deep hover:shadow-2xl"
            >
              Lihat Semua Portofolio
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
