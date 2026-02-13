"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";

const navLinks = [
  { href: "#hero", label: "Start" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#galeria", label: "Galeria" },
  { href: "#o-nas", label: "O nas" },
];

export default function TestDemoPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const galleryRef = useRef(null);
  const aboutRef = useRef(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Menu */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800"
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            <Link href="/" className="text-xl font-bold tracking-tight text-cyan-400">
              Vertex<span className="text-slate-400">.studio</span>
            </Link>

            {/* Desktop menu */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile menu */}
          <motion.div
            initial={false}
            animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <ul className="py-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-slate-300 hover:text-cyan-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </nav>
      </motion.header>

      {/* Hero */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/hero1/1920/1080"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            <span className="text-white">Tworzymy </span>
            <span className="text-cyan-400">digital</span>
            <span className="text-white"> doświadczenia</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Łączymy strategię, design i technologię, aby budować marki i produkty, które przyciągają uwagę.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#uslugi"
              className="px-6 py-3 rounded-full bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition-colors"
            >
              Poznaj usługi
            </a>
            <a
              href="#kontakt"
              className="px-6 py-3 rounded-full border border-slate-600 text-slate-300 hover:border-cyan-500 hover:text-cyan-400 transition-colors"
            >
              Skontaktuj się
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="block w-6 h-10 border-2 border-slate-500 rounded-full mx-auto"
            style={{ borderBottomColor: "transparent" }}
          />
        </motion.div>
      </section>

      {/* Sekcja Usługi */}
      <section id="uslugi" ref={servicesRef} className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-center mb-4"
          >
            Co robimy
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-center max-w-xl mx-auto mb-16"
          >
            Od koncepcji po wdrożenie — wspieramy marki na każdym etapie cyfrowej transformacji.
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Branding",
                desc: "Tożsamość wizualna, naming i systemy designu, które wyróżniają Cię na rynku.",
                img: "https://picsum.photos/seed/s1/600/400",
              },
              {
                title: "Aplikacje webowe",
                desc: "Szybkie, skalowalne i piękne aplikacje — od MVP po zaawansowane platformy.",
                img: "https://picsum.photos/seed/s2/600/400",
              },
              {
                title: "Content & UX",
                desc: "Treści i interfejsy budowane wokół potrzeb użytkownika i celów biznesowych.",
                img: "https://picsum.photos/seed/s3/600/400",
              },
            ].map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl overflow-hidden bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-colors"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <motion.img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Sekcja Galeria */}
      <section id="galeria" ref={galleryRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-center mb-4"
          >
            Wybrane realizacje
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-center max-w-xl mx-auto mb-16"
          >
            Projekty, z których jesteśmy dumni — i nasi klienci też.
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["g1", "g2", "g3", "g4", "g5", "g6"].map((seed, i) => (
              <motion.div
                key={seed}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-xl overflow-hidden aspect-[4/3]"
              >
                <img
                  src={`https://picsum.photos/seed/${seed}/600/450`}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sekcja O nas */}
      <section id="o-nas" ref={aboutRef} className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 w-full lg:w-1/2"
          >
            <img
              src="https://picsum.photos/seed/about/800/600"
              alt="Zespół"
              className="rounded-2xl w-full shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:max-w-lg"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Kilka słów o nas</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Vertex Studio powstało z przekonania, że najlepsze produkty rodzą się na styku dyscyplin. Zespół
              projektantów, developerów i strategów współpracuje z markami z całego świata.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Wierzymy w prostotę, czytelność i technologię, która służy ludziom. Każdy projekt traktujemy jak
              własny — od pierwszego szkicu po ostatni deploy.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-6 text-slate-500"
            >
              <span className="font-semibold text-cyan-400">12+</span>
              <span>lat doświadczenia</span>
              <span className="font-semibold text-cyan-400">80+</span>
              <span>zrealizowanych projektów</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stopka */}
      <footer id="kontakt" className="py-12 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-slate-500 text-sm">© Vertex Studio. Strona testowa.</span>
          <div className="flex gap-6">
            <a href="#hero" className="text-slate-400 hover:text-cyan-400 text-sm">
              Do góry
            </a>
            <Link href="/" className="text-slate-400 hover:text-cyan-400 text-sm">
              Strona główna
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
