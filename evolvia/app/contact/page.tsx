"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [sending, setSending] = useState(false);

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
            Parlons de votre projet.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Répondez à quelques questions. On vous recontacte dans les 24h.
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 pb-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <form
            action="https://formspree.io/f/REPLACE_ID"
            method="POST"
            onSubmit={() => setSending(true)}
            className="space-y-6"
          >
            {/* Name row */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Prénom
                </label>
                <input
                  type="text"
                  name="prenom"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600/50 transition-colors"
                  placeholder="Jean"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nom</label>
                <input
                  type="text"
                  name="nom"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600/50 transition-colors"
                  placeholder="Dupont"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600/50 transition-colors"
                placeholder="jean@exemple.fr"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                name="telephone"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600/50 transition-colors"
                placeholder="06 12 34 56 78"
              />
            </div>

            {/* Sector */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Secteur d&apos;activité
              </label>
              <select
                name="secteur"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-600/50 transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-dark">
                  Sélectionnez...
                </option>
                <option value="artisan-btp" className="bg-dark">
                  Artisan BTP
                </option>
                <option value="restauration" className="bg-dark">
                  Restauration
                </option>
                <option value="immobilier" className="bg-dark">
                  Immobilier
                </option>
                <option value="commerce" className="bg-dark">
                  Commerce
                </option>
                <option value="autre" className="bg-dark">
                  Autre
                </option>
              </select>
            </div>

            {/* Offer */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Offre qui vous intéresse
              </label>
              <select
                name="offre"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-600/50 transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-dark">
                  Sélectionnez...
                </option>
                <option value="starter" className="bg-dark">
                  Starter 490€
                </option>
                <option value="business" className="bg-dark">
                  Business 990€
                </option>
                <option value="pro-ia" className="bg-dark">
                  Pro + IA 1 490€
                </option>
                <option value="indecis" className="bg-dark">
                  Je ne sais pas encore
                </option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Message libre
              </label>
              <textarea
                name="message"
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600/50 transition-colors resize-none"
                placeholder="Décrivez votre projet en quelques mots..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-full text-sm font-medium transition-all btn-glow flex items-center justify-center gap-2"
            >
              {sending ? (
                <>
                  <svg
                    className="animate-spin w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Envoi en cours...
                </>
              ) : (
                "Envoyer ma demande"
              )}
            </button>
          </form>

          {/* Alternative */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm mb-2">
              Pas fan des formulaires ?
            </p>
            <a
              href="mailto:contact@evolvia.fr"
              className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors"
            >
              Envoyez-nous un email direct : contact@evolvia.fr
            </a>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Réponse sous 24h
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
