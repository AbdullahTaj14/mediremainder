"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, BellRing, History, Pill } from "lucide-react";

const FEATURES = [
  {
    icon: BellRing,
    title: "Smart Reminders",
    description: "Multiple daily reminder times with alarms that won't let you forget a dose.",
  },
  {
    icon: History,
    title: "Full History",
    description: "See every dose taken, missed, or skipped at a glance, whenever you need to.",
  },
  {
    icon: BarChart3,
    title: "Adherence Analytics",
    description: "Track streaks and completion rates so you can see your progress over time.",
  },
];

export function MarketingHero() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20 sm:px-6">
      <div className="mx-auto w-full max-w-3xl text-center">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-4 py-1.5 text-xs font-medium text-accent"
        >
          <Pill className="h-3.5 w-3.5" />
          Medicine reminders, made simple
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-6 text-4xl font-bold tracking-tight text-text sm:text-5xl md:text-6xl"
        >
          Never miss a dose <span className="text-accent">again.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg"
        >
          Track your medicines, schedule smart reminders, and stay on top of your health — all
          in one clean, focused dashboard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/sign-up"
            className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover"
          >
            Get Started — It&apos;s Free
          </Link>
          <Link
            href="/sign-in"
            className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-text transition hover:border-white/30 hover:bg-white/5"
          >
            Sign in
          </Link>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 + index * 0.08 }}
              className="rounded-2xl border border-white/5 bg-surface/60 p-5 text-left"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                <feature.icon className="h-5 w-5 text-accent" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-text">{feature.title}</h3>
              <p className="mt-1.5 text-xs text-muted">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
