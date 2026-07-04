"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import { useCountUp } from "@/hooks/useCountUp";

export function AnalyticsStat({
  label,
  value,
  suffix = "",
  icon: Icon,
  index,
}: {
  label: string;
  value: number;
  suffix?: string;
  icon: ComponentType<{ className?: string }>;
  index: number;
}) {
  const animated = useCountUp(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="rounded-3xl border border-white/5 bg-surface/60 p-5"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15">
          <Icon className="h-5 w-5 text-accent" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold text-text">
        {Math.round(animated)}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </motion.div>
  );
}
