"use client";

import { motion } from "framer-motion";
import FAQ from "@/components/FAQ";

const faqItems = [
  {
    question: "Comment se déroule la livraison ?",
    answer:
      "Après validation de vos éléments (textes, photos, informations), on démarre la construction. Vous recevez un lien de prévisualisation avant la mise en ligne. Une fois validé, votre site est déployé en quelques minutes.",
  },
  {
    question: "Que faire si je ne suis pas satisfait ?",
    answer:
      "On travaille avec vous jusqu'à votre satisfaction. Chaque offre inclut une révision pour ajuster le design et le contenu selon vos retours. Notre objectif : que vous soyez fier de votre site.",
  },
  {
    question: "Puis-je demander des modifications après livraison ?",
    answer:
      "Oui. Vous avez accès à votre site et pouvez le modifier librement. Pour les modifications plus complexes, notre retainer à 150€/mois couvre toutes les mises à jour dont vous avez besoin.",
  },
  {
    question: "Comment fonctionne le retainer mensuel ?",
    answer:
      "Pour 150€/mois, on gère votre site au quotidien : mises à jour de contenu, backups réguliers, support technique, et optimisations continues. Vous pouvez envoyer vos demandes par email à tout moment.",
  },
  {
    question: "Mon site est en panne, que faire ?",
    answer:
      "Contactez-nous immédiatement à contact@evolvia.fr avec le sujet « URGENT ». Les clients avec retainer ont une priorité de traitement. On intervient dans les plus brefs délais.",
  },
  {
    question: "Puis-je annuler le retainer ?",
    answer:
      "Oui, le retainer est sans engagement. Vous pouvez annuler à tout moment avec un préavis de 30 jours. Votre site reste en ligne et vous gardez un accès complet.",
  },
  {
    question: "Quels délais pour les modifications ?",
    answer:
      "Les modifications mineures (textes, images) sont traitées sous 24-48h. Les modifications structurelles (nouvelles pages, fonctionnalités) sont planifiées sous 5 jours ouvrés.",
  },
  {
    question: "Comment vous contacter en urgence ?",
    answer:
      "Envoyez un email à contact@evolvia.fr avec le sujet « URGENT ». Les clients retainer bénéficient d'un traitement prioritaire avec un temps de réponse garanti sous 4h en jours ouvrés.",
  },
];

export default function SupportPage() {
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
            On est là.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Une question, un problème, une idée ? On vous répond.
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Emergency contact */}
      <section className="py-16 pb-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto glass-card p-8 text-center"
        >
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-6 h-6 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-white mb-2">Urgence ?</h3>
          <p className="text-sm text-gray-400 mb-4">
            Site en panne ou problème critique ?
          </p>
          <a
            href="mailto:contact@evolvia.fr?subject=URGENT"
            className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors"
          >
            contact@evolvia.fr
          </a>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-gray-500">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            Réponse prioritaire sous 4h (retainer)
          </div>
        </motion.div>
      </section>
    </>
  );
}
