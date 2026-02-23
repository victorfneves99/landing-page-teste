"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function Hero() {
  const [mode, setMode] = useState<"comprar" | "alugar">("comprar");

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center relative bg-white"
    >
      <div className="container-max pt-32 pb-20">
        {/* texto */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl leading-tight font-semibold mb-6">
            Encontre o imóvel ideal para seu próximo capítulo
          </h1>

          <p className="text-lg text-neutral-500 mb-12">
            Compra, venda e aluguel de imóveis premium com experiência digital
            moderna.
          </p>
        </motion.div>

        {/* search box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white border border-neutral-200 shadow-xl rounded-2xl p-4"
            role="search"
          >
            {/* tabs */}
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setMode("comprar")}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  mode === "comprar"
                    ? "bg-black text-white"
                    : "bg-neutral-100 text-neutral-600"
                }`}
              >
                Comprar
              </button>

              <button
                type="button"
                onClick={() => setMode("alugar")}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  mode === "alugar"
                    ? "bg-black text-white"
                    : "bg-neutral-100 text-neutral-600"
                }`}
              >
                Alugar
              </button>
            </div>

            {/* inputs */}
            <div className="grid md:grid-cols-4 gap-3">
              <div>
                <label htmlFor="hero-location" className="sr-only">
                  Cidade ou bairro
                </label>
                <input
                  id="hero-location"
                  name="location"
                  placeholder="Cidade ou bairro"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label htmlFor="hero-type" className="sr-only">
                  Tipo de imóvel
                </label>
                <input
                  id="hero-type"
                  name="propertyType"
                  placeholder="Tipo de imóvel"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label htmlFor="hero-price" className="sr-only">
                  Faixa de preço
                </label>
                <input
                  id="hero-price"
                  name="priceRange"
                  placeholder="Faixa de preço"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <button
                type="submit"
                className="bg-black text-white rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition"
              >
                <Search size={18} />
                Buscar
              </button>
            </div>
          </form>
        </motion.div>

        {/* micro trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mt-10 text-sm text-neutral-400"
        >
          +1.200 imóveis disponíveis • Atendimento especializado
        </motion.div>
      </div>
    </section>
  );
}
