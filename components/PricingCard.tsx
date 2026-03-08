"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface PricingCardProps {
  name: string;
  price: string;
  badge?: string;
  delay: string;
  features: string[];
  highlighted?: boolean;
  index: number;
}

export default function PricingCard({
  name,
  price,
  badge,
  delay,
  features,
  highlighted = false,
  index,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true }}
      className={`relative rounded-2xl p-8 transition-all duration-300 ${
        highlighted
          ? "bg-indigo-600/10 border-2 border-indigo-600/40 scale-[1.02]"
          : "glass-card"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs px-4 py-1 rounded-full whitespace-nowrap">
          {badge}
        </span>
      )}

      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
          {name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white">{price}</span>
          <span className="text-gray-400 text-sm">€</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">Délai : {delay}</p>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
            <svg
              className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${
          highlighted
            ? "bg-indigo-600 hover:bg-indigo-500 text-white btn-glow"
            : "border border-white/10 text-white hover:border-indigo-600/50 hover:bg-indigo-600/10"
        }`}
      >
        Commencer
      </Link>
    </motion.div>
  );
}
