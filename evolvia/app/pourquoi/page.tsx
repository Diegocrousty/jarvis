"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-white">
      {count.toLocaleString("fr-FR")}
      {suffix}
    </div>
  );
}

const painPoints = [
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    stat: "67%",
    title: "Des clients qui partent chez la concurrence",
    description: "67% des consommateurs cherchent en ligne avant d'acheter.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    ),
    stat: "0",
    title: "Impossible de travailler la nuit",
    description: "Sans site, personne ne peut vous contacter à 23h.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    stat: "3×",
    title: "Vous semblez moins professionnel",
    description: "Un site crée la confiance avant même le 1er contact.",
  },
];

export default function PourquoiPage() {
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
            Vos concurrents ont déjà un site.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            En France, 40% des artisans n&apos;en ont pas. Mais leurs clients les
            cherchent sur Google.
          </motion.p>
        </div>
      </section>

      {/* Animated stats */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { target: 340000, suffix: "", label: "entreprises sans site en France" },
            { target: 44, suffix: "%", label: "des clients trouvent leurs prestataires en ligne" },
            { target: 3, suffix: "×", label: "plus de confiance avec un site professionnel" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <p className="text-sm text-gray-500 mt-3">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pain points */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl text-white mb-12 text-center"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Ce que vous perdez sans site
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8">
            {painPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-600/20 flex items-center justify-center mb-5">
                  {point.icon}
                </div>
                <div className="text-2xl font-bold text-indigo-400 mb-2">
                  {point.stat}
                </div>
                <h4 className="text-lg font-medium text-white mb-2">
                  {point.title}
                </h4>
                <p className="text-sm text-gray-400">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IA advantage */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl text-white mb-4 text-center"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            L&apos;IA change tout. Maintenant.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-center mb-12 max-w-2xl mx-auto"
          >
            Comparez votre quotidien avec et sans un site doté d&apos;IA.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="glass-card p-8 border-red-500/10"
            >
              <span className="text-xs uppercase tracking-widest text-red-400 mb-4 block">
                Avant — Sans IA
              </span>
              <ul className="space-y-4">
                {[
                  "Vous répondez aux appels manuellement",
                  "Vous ratez des demandes le soir et le week-end",
                  "Vous fermez à 18h — vos clients aussi",
                  "Impossible de qualifier les prospects",
                  "Devis envoyés en retard",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                    <span className="text-red-400 mt-0.5">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* After */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 border-indigo-600/20"
            >
              <span className="text-xs uppercase tracking-widest text-indigo-400 mb-4 block">
                Après — Avec Evolvia + IA
              </span>
              <ul className="space-y-4">
                {[
                  "Le chatbot IA répond instantanément",
                  "Demandes traitées 24h/7, même à 2h du matin",
                  "Votre business ne dort jamais",
                  "Les leads sont qualifiés automatiquement",
                  "Devis envoyés en temps réel par le bot",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <span className="text-indigo-400 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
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
          className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-600/20 to-indigo-900/10 border border-indigo-600/20 p-12 md:p-16 text-center"
        >
          <h2
            className="text-3xl md:text-5xl text-white mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Prêt à changer ça ?
          </h2>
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
