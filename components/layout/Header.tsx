"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { name: "Início", href: "#inicio" },
  { name: "Imóveis", href: "#imoveis" },
  { name: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 200;

      links.forEach((link) => {
        const section = document.querySelector(link.href) as HTMLElement | null;

        if (!section) return;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActive(link.href);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm border-b" : "bg-transparent"
      }`}
    >
      <div className="container-max flex h-20 items-center justify-between">
        <Link href="#inicio" className="font-semibold text-xl">
          PrimeEstate
        </Link>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`transition ${
                active === link.href
                  ? "text-black"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="#contato"
          className="bg-black text-white px-5 py-2 rounded-full text-sm hover:scale-105 transition"
        >
          Falar com especialista
        </Link>
      </div>
    </motion.header>
  );
}
