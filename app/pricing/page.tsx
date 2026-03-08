"use client";

import { motion } from "framer-motion";
import PricingCard from "@/components/PricingCard";
import FAQ from "@/components/FAQ";

const plans = [
  {
    name: "Starter",
    price: "490",
    badge: "Le plus rapide",
    delay: "3 jours",
    features: [
      "Landing page sur mesure",
      "Design mobile-first",
      "Formulaire de contact",
      "Déploiement inclus",
      "1 an d'hébergement",
    ],
  },
  {
    name: "Business",
    price: "990",
    badge: "Le plus populaire",
    delay: "5 jours",
    highlighted: true,
    features: [
      "Tout le Starter",
      "5 pages complètes",
      "Galerie photos",
      "Page À propos",
      "Optimisation SEO",
      "Hébergement 1 an",
    ],
  },
  {
    name: "Pro + IA",
    price: "1 490",
    badge: "Le plus puissant",
    delay: "7 jours",
    features: [
      "Tout le Business",
      "Chatbot IA Claude",
      "Répond 24h/7",
      "Qualifie vos leads",
      "Rapports mensuels",
    ],
  },
];

const comparison = [
  { label: "Prix", agencies: "5 000-50 000€", freelancers: "300-2 000€", evolvia: "500-5 000€" },
  { label: "Délai", agencies: "2-6 mois", freelancers: "1-4 semaines", evolvia: "3-10 jours" },
  { label: "IA native", agencies: "❌", freelancers: "❌", evolvia: "✅" },
  { label: "Spécialisé France", agencies: "✅", freelancers: "❌", evolvia: "✅" },
  { label: "Support post-livraison", agencies: "✅", freelancers: "❌", evolvia: "✅" },
];

const faqItems = [
  {
    question: "Qu'est-ce qui est inclus dans le déploiement ?",
    answer:
      "Le déploiement comprend l'hébergement de votre site sur une infrastructure rapide et sécurisée, la configuration de votre nom de domaine, le certificat SSL, et la mise en ligne complète. Vous n'avez rien à faire techniquement.",
  },
  {
    question: "Je n'ai aucune connaissance technique. Est-ce un problème ?",
    answer:
      "Pas du tout. C'est même pour ça qu'on existe. On gère 100% de la partie technique. Vous nous fournissez vos informations (textes, photos, coordonnées) et on s'occupe de tout le reste.",
  },
  {
    question: "Combien de temps dure vraiment la livraison ?",
    answer:
      "Les délais annoncés sont nos délais réels : 3 jours pour le Starter, 5 pour le Business, 7 pour le Pro + IA. Le compteur démarre quand on a reçu tous vos éléments (textes, photos, etc.).",
  },
  {
    question: "Puis-je modifier le site moi-même après livraison ?",
    answer:
      "Oui, on vous livre un accès complet. Si vous préférez ne pas vous en occuper, notre retainer à 150€/mois inclut les mises à jour, le contenu, les backups et le support technique.",
  },
  {
    question: "Comment se passe le paiement ?",
    answer:
      "50% à la commande, 50% à la livraison. On accepte les virements bancaires et les paiements par carte. Pas d'engagement long terme, pas de frais cachés.",
  },
];

export default function PricingPage() {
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
            Transparent. Simple. Efficace.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Pas de surprise. Pas de jargon. Un prix, un délai, un résultat.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} {...plan} index={i} />
          ))}
        </div>
      </section>

      {/* Retainer */}
      <section className="py-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto glass-card p-8 md:p-12 text-center"
        >
          <h3
            className="text-2xl md:text-3xl text-white mb-3"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Pas le temps de gérer ?
          </h3>
          <p className="text-gray-400 mb-2">
            <span className="text-white font-medium">150€/mois</span> : mises à
            jour, contenu, backup, support.
          </p>
          <p className="text-gray-500 text-sm">On gère tout.</p>
        </motion.div>
      </section>

      {/* Comparison table */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl text-white mb-8 text-center"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Pourquoi nous choisir
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-gray-500 font-normal" />
                  <th className="text-center py-4 px-4 text-gray-500 font-normal">
                    Grandes agences
                  </th>
                  <th className="text-center py-4 px-4 text-gray-500 font-normal">
                    Freelancers
                  </th>
                  <th className="text-center py-4 px-4 text-indigo-400 font-medium">
                    EVOLVIA
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-4 px-4 text-gray-400">{row.label}</td>
                    <td className="py-4 px-4 text-center text-gray-500">
                      {row.agencies}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-500">
                      {row.freelancers}
                    </td>
                    <td className="py-4 px-4 text-center text-white font-medium">
                      {row.evolvia}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl text-white mb-8 text-center"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Questions fréquentes
          </motion.h3>
          <FAQ items={faqItems} />
        </div>
      </section>
    </>
  );
}
