"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";

export function StatCard({
  label,
  value,
  icon: Icon,
  gradient,
  index,
}: {
  label: string;
  value: string;
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      className={`relative overflow-hidden rounded-3xl border border-white/5 p-5 shadow-lg ${gradient}`}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
          <Icon className="h-5 w-5 text-white" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-white/80">{label}</p>
    </motion.div>
  );
}
