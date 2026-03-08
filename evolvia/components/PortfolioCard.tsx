"use client";

import { motion } from "framer-motion";

interface PortfolioCardProps {
  name: string;
  city: string;
  tag: string;
  gradient: string;
  index: number;
}

export default function PortfolioCard({ name, city, tag, gradient, index }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="glass-card overflow-hidden group cursor-default"
    >
      {/* Browser frame */}
      <div className="bg-dark-300 px-4 py-3 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-dark-200 rounded-md px-4 py-1 text-[10px] text-gray-500">
            {name.toLowerCase().replace(/\s/g, "")}.fr
          </div>
        </div>
      </div>

      {/* Screenshot placeholder */}
      <div
        className={`h-48 ${gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Info */}
      <div className="p-6">
        <h3 className="text-lg font-medium text-white mb-1">
          {name} — {city}
        </h3>
        <p className="text-sm text-gray-500">{tag}</p>
      </div>
    </motion.div>
  );
}
