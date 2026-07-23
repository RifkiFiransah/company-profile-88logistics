"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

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

const SERVICES = [
  {
    title: "Project Logistics",
    desc: "Freight forwarding & penanganan proyek: perencanaan, pengangkutan darat/laut/udara, validasi & bongkar muat.",
    img: "/img/backgrounds/16.png",
  },
  {
    title: "Transportasi Darat",
    desc: "Pengangkutan kargo darat untuk kebutuhan umum dan proyek dengan standar keamanan tinggi.",
    img: "/img/illustrations/TRONTON.png",
  },
  {
    title: "Third Party Logistics (3PL)",
    desc: "Solusi logistik terintegrasi mulai dari freight forwarding hingga pengiriman pintu ke pintu.",
    img: "/img/backgrounds/loginbg.jpg",
  },
  {
    title: "Cold Logistics",
    desc: "Spesialisasi penyimpanan dan transportasi berpendingin untuk menjaga kesegaran produk.",
    img: "/img/illustrations/ac.png",
  },
  {
    title: "Warehouse Logistics",
    desc: "Manajemen inventaris, otomatisasi teknologi, dan optimalisasi layout gudang yang efisien.",
    img: "/img/illustrations/cstorage.png",
  },
];

export function Services() {
  return (
    <section id="layanan" className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* Background Ornaments */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[120px]" />
      </div>
      {/* <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-[120px] -z-10" /> */}

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <h2 className="font-heading text-3xl font-extrabold text-blue-900 md:text-4xl">
            LAYANAN KAMI
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500" />
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 justify-center perspective-[1000px]">
          {SERVICES.map((s, idx) => (
            <TiltCard key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative h-80 overflow-hidden rounded-3xl"
                style={{ transform: "translateZ(30px)" }}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900/40 transition-colors duration-300 group-hover:bg-blue-900/60" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                  <h3 className="font-heading text-2xl font-bold uppercase">{s.title}</h3>
                  <p className="mt-2 text-sm text-gray-200 line-clamp-3">{s.desc}</p>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
