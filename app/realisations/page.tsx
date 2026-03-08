"use client";

import { motion } from "framer-motion";
import PortfolioCard from "@/components/PortfolioCard";
import Link from "next/link";

const projects = [
  {
    name: "Plomberie Martin",
    city: "Paris",
    tag: "Artisan BTP • Starter 490€ • 3 jours",
    gradient: "bg-gradient-to-br from-slate-700 via-blue-900 to-slate-800",
  },
  {
    name: "Électricien Dubois",
    city: "Lyon",
    tag: "Artisan BTP • Business 990€ • 5 jours",
    gradient: "bg-gradient-to-br from-amber-900 via-orange-800 to-yellow-900",
  },
  {
    name: "Immo Horizon",
    city: "Bordeaux",
    tag: "Agence Immobilière • Pro 1490€ • 7 jours",
    gradient: "bg-gradient-to-br from-teal-900 via-emerald-800 to-green-900",
  },
];

const stats = [
  { value: "+40%", label: "de visibilité Google en 30 jours" },
  { value: "3×", label: "plus de crédibilité perçue" },
  { value: "24h/7", label: "clients qualifiés avec le chatbot IA" },
];

export default function RealisationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl text-white mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Ce qu&apos;on livre.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Des exemples réels. Des résultats concrets.
          </motion.p>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <PortfolioCard key={project.name} {...project} index={i} />
          ))}
        </div>
      </section>

      {/* Results section */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl text-white mb-12 text-center"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Ce que ça change concrètement
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card p-8 text-center"
              >
                <div className="text-4xl font-bold text-indigo-400 mb-3">
                  {stat.value}
                </div>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 pb-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h3
            className="text-2xl md:text-3xl text-white mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Envie du même résultat ?
          </h3>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full text-sm font-medium transition-all btn-glow"
          >
            Commencer maintenant
            <span>→</span>
          </Link>
        </motion.div>
      </section>
    </>
  );
}
