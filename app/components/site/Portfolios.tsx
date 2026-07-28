import React from "react";
import Link from "next/link";

const PORTFOLIOS = [
  { title: "Distribusi Jagung Impor EX Brazil & Argentina", img: "/img/backgrounds/11.png" },
  {
    title: "Distribusi Bantuan Pemerintah Kabupaten Kuningan melalui PT. Mukti Rekso Abadi",
    img: "/img/illustrations/12.png",
  },
  {
    title:
      "Distribusi bantuan sosial Provinsi Jawa Barat Tahap I di Kab. Kuningan Kab./Kota Cirebon",
    img: "/img/illustrations/13.png",
  },
  { title: "Distribusi Bantuan Provinsi Jawa Barat Tahap II", img: "/img/backgrounds/18.png" },
  {
    title: "Distribusi Bantuan Sosial Beras Kementrian Sosial RI oleh PT. BHANDA GRAHA REKSA",
    img: "/img/illustrations/15.png",
  },
  {
    title: "Distribusi Bantuan Sosial Provinsi Jawa Barat Tahap III",
    img: "/img/backgrounds/8.png",
  },
  { title: "Distribusi peralatan PT. PERTAMINA (Refinery Unit)", img: "/img/illustrations/19.png" },
  {
    title: "Distribusi Bantuan Beras PPKM (Perum Bulog) untuk wilayah Kerja Provinsi Jawa Barat",
    img: "/img/backgrounds/14.png",
  },
  {
    title:
      "Distribusi Vaksin dan penunjang vaksinasi seluruh kabupaten kota di wilayah Provinsi Jawa Barat",
    img: "/img/backgrounds/test.png",
  },
  {
    title: "Distribusi rapid tes Kementerian Kesehatan RI Melalui PT. SD BIOSENSOR",
    img: "/img/illustrations/17.png",
  },
  {
    title: "Distribusi Bantuan Pangan Cadangan Beras Pemerintah Perum BULOG 2023 tahap 1",
    img: "/img/backgrounds/9.png",
  },
  {
    title: "Distribusi bantuan STUNTING untuk wilayah Provinsi Jawa Barat Tahun 2023",
    img: "/img/backgrounds/rapid.png",
  },
  {
    title: "Distribusi Bantuan Pangan Cadangan Beras Pemerintah Perum BULOG 2023 tahap 3",
    img: "/img/backgrounds/salur.png",
  },
];

export function Portfolios({ showAll = false }) {
  const displayedPortfolios = showAll ? PORTFOLIOS : PORTFOLIOS.slice(0, 6);

  return (
    <section id="portofolio" className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* Background Ornaments */}
      <div className="absolute top-0 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-blue-900 md:text-4xl">
            Portofolio Proyek Kami
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500" />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedPortfolios.map((p, i) => (
            <div
              key={i}
              className="group bg-white/80 backdrop-blur-sm p-4 border border-white/50 rounded-2xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden"
            >
              <div className="h-64 w-full overflow-hidden rounded-xl mb-4">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-2 pb-2">
                <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded-md mb-2">
                  Logistics
                </span>
                <h3 className="font-bold text-blue-900 text-lg leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                  Pengalaman proyek distribusi skala nasional untuk instansi pemerintah dan
                  korporasi.
                </p>
              </div>
            </div>
          ))}
        </div>
        {!showAll && (
          <div className="text-center mt-12">
            <Link
              href="/portfolios"
              className="inline-block px-8 py-3 bg-blue-900 text-white rounded-full hover:bg-blue-800 transition-colors"
            >
              Lihat Semua Portofolio
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
