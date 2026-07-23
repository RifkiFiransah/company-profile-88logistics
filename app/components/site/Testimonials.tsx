"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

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

const ITEMS = [
  {
    name: "Operational Manager",
    role: "PT. BGR",
    quote: "Distribusi beras tepat waktu dan sangat profesional dalam penanganan.",
    initial: "B",
  },
  {
    name: "Supply Chain Head",
    role: "Bulog",
    quote: "Sistem tracking real-time mereka sangat membantu koordinasi di lapangan.",
    initial: "BL",
  },
  {
    name: "Logistics Manager",
    role: "Pos Indonesia",
    quote: "Layanan logistik yang sangat handal dan efisien untuk operasional kami.",
    initial: "PI",
  },
  {
    name: "Project Director",
    role: "BPBD",
    quote: "Respon cepat dan komitmen tinggi dalam mendukung tugas kemanusiaan.",
    initial: "BP",
  },
  {
    name: "Operations Head",
    role: "PT. Wonokoyo",
    quote: "Mitra logistik yang dapat diandalkan untuk menjaga kualitas produk kami.",
    initial: "W",
  },
  {
    name: "Finance Manager",
    role: "PT. Sido Agung",
    quote: "Proses administrasi dan operasional sangat transparan dan efisien.",
    initial: "SA",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 overflow-hidden" data-aos="fade-up">
      {/* Background Ornaments */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold text-blue-900 md:text-4xl">
            APA KATA KLIEN KAMI
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500" />
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{ 768: { slidesPerView: 3 } }}
          className="pb-12 perspective-[1000px]"
        >
          {ITEMS.map((t, i) => (
            <SwiperSlide key={i}>
              <TiltCard>
                <div
                  className="bg-white p-8 shadow-sm border border-gray-100 h-full mb-12"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <div className="flex gap-1 text-orange-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-orange-500" />
                    ))}
                  </div>
                  <blockquote className="text-gray-600 italic">"{t.quote}"</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t pt-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-900 text-white font-bold">
                      {t.initial}
                    </div>
                    <div>
                      <div className="font-bold text-blue-900 text-sm">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
