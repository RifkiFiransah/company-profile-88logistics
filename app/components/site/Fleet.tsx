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

const FLEET = [
  {
    img: "/img/cars/cdd.png",
    title: "Colt Diesel Double Standard",
    capacity: "5 - 8 Ton",
    area: "Pulau Jawa",
    feature: "Box Pendingin",
  },
  {
    img: "/img/cars/CDDLONG.png",
    title: "Colt Diesel Double Long",
    capacity: "7 - 10 Ton",
    area: "Jawa - Bali",
    feature: "Box Pendingin",
  },
  {
    img: "/img/cars/ENGKEL.png",
    title: "Colt Diesel Engkel",
    capacity: "1 - 2 Ton",
    area: "Jabodetabek",
    feature: "Box Aluminium",
  },
  {
    img: "/img/cars/bg-tronton.png",
    title: "Tronton & Built up",
    capacity: "10 - 20 Ton",
    area: "Pulau Jawa",
    feature: "Box Aluminium",
  },
];

export function Fleet() {
  return (
    <section id="armada" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <h2 className="font-heading text-3xl font-extrabold text-blue-900 md:text-4xl">
            ARMADA KAMI
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500" />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 perspective-[1000px]">
          {FLEET.map((f, idx) => (
            <TiltCard key={f.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl h-full"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="aspect-4/3 overflow-hidden mb-6">
                  <img
                    src={f.img}
                    alt={f.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-heading text-lg font-bold text-blue-900 mb-4">{f.title}</h3>
                <dl className="space-y-2 text-sm text-gray-700">
                  <div className="flex">
                    <dt className="w-20 text-gray-500">Kapasitas</dt>
                    <dd className="font-medium">: {f.capacity}</dd>
                  </div>
                  <div className="flex">
                    <dt className="w-20 text-gray-500">Area</dt>
                    <dd className="font-medium">: {f.area}</dd>
                  </div>
                  <div className="flex">
                    <dt className="w-20 text-gray-500">Fitur</dt>
                    <dd className="font-medium">: {f.feature}</dd>
                  </div>
                </dl>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
