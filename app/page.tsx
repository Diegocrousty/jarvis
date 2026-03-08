"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import BenefitCard from "@/components/BenefitCard";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const benefits = [
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Nouveaux clients 24h/7",
    description: "Votre site travaille pendant que vous dormez.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Crédibilité instantanée",
    description: "Un artisan avec un site inspire 3x plus confiance.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    title: "Choisissez vos clients",
    description: "Arrêtez de prendre n'importe quoi. Qualifiez en ligne.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: "IA intégrée",
    description: "Chatbot qui répond aux demandes, même à 2h du matin.",
  },
];

const steps = [
  { num: "01", title: "On analyse votre activité", time: "15 min" },
  { num: "02", title: "On construit votre site", time: "3 jours" },
  { num: "03", title: "Vous recevez, vous lancez", time: "Clé en main" },
];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 grain">
        {/* Grid dots bg */}
        <div className="absolute inset-0 grid-dots opacity-30" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-gray-400 mb-8 pulse-subtle"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            IA • Websites • Automations
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Votre entreprise mérite
            <br />
            d&apos;être trouvée.
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            On construit votre présence en ligne en 3 jours.
            <br className="hidden md:block" />
            Clé en main. IA native. Résultats garantis.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link
              href="/realisations"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all btn-glow"
            >
              Voir nos réalisations
            </Link>
            <Link
              href="/pricing"
              className="border border-white/15 hover:border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all hover:bg-white/5"
            >
              Nos offres
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500"
          >
            {["490€", "Livré en 3 jours", "99% de marge client", "IA native"].map(
              (item, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                  )}
                  {item}
                </span>
              )
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="bounce-slow">
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* ── PROBLEM / SOLUTION ── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-xs uppercase tracking-widest text-gray-600 mb-4 block">
              Le problème
            </span>
            <h3
              className="text-3xl md:text-4xl text-white mb-6 leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              65% des artisans ont un site...
              <br />
              mais 40% n&apos;en ont pas du tout.
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Vos clients vous cherchent sur Google. Ils ne vous trouvent pas.
            </p>

            {/* Google Maps mockup */}
            <div className="mt-8 glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="text-xs text-gray-500">Google Maps — &quot;plombier paris 15&quot;</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
                  <div className="w-8 h-8 rounded bg-green-500/20 flex items-center justify-center text-xs text-green-400">1</div>
                  <div>
                    <div className="text-xs text-white">Plomberie Martin ★★★★★</div>
                    <div className="text-[10px] text-gray-500">plomberie-martin.fr — Site professionnel</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg bg-white/3 opacity-50">
                  <div className="w-8 h-8 rounded bg-gray-700 flex items-center justify-center text-xs text-gray-500">2</div>
                  <div>
                    <div className="text-xs text-gray-400">Dupont Plomberie ★★★☆☆</div>
                    <div className="text-[10px] text-gray-600">Pas de site web</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg bg-white/3 opacity-30">
                  <div className="w-8 h-8 rounded bg-gray-700 flex items-center justify-center text-xs text-gray-500">3</div>
                  <div>
                    <div className="text-xs text-gray-500">Services Plomberie ★★☆☆☆</div>
                    <div className="text-[10px] text-gray-700">Page Facebook uniquement</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs uppercase tracking-widest text-indigo-400 mb-4 block">
              Notre réponse
            </span>
            <h3
              className="text-3xl md:text-4xl text-white mb-6 leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Un site professionnel
              <br />
              livré en 3 jours.
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Pas en 3 mois. Pas 3 000€.{" "}
              <span className="text-white font-medium">490€.</span>
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { val: "490€", label: "à partir de" },
                { val: "3j", label: "de délai" },
                { val: "100%", label: "clé en main" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-white">{stat.val}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-5xl text-white mb-4"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Pourquoi un site change tout
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <BenefitCard
                key={i}
                icon={b.icon}
                title={b.title}
                description={b.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-5xl text-white mb-4"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Comment ça marche
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px step-line" />

            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full border border-indigo-600/30 bg-indigo-600/10 mb-5 mx-auto">
                    <span className="text-indigo-400 text-sm font-bold">{step.num}</span>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{step.title}</h3>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {step.time}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 md:py-32 px-6">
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
            Prêt à être trouvé ?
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
