"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const items = [
  {
    id: 1,
    title: "Apartamento Luxo",
    price: "R$1.2M",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070",
  },
  {
    id: 2,
    title: "Cobertura",
    price: "R$2.9M",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070",
  },
  {
    id: 3,
    title: "Casa Moderna",
    price: "R$3.5M",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070",
  },
];

export default function Featured() {
  return (
    <section id="imoveis" className="py-24 bg-neutral-50">
      <div className="container-max">
        <h2 className="text-4xl mb-12">Destaques</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >
              <div className="relative h-64">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-neutral-500">{p.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
