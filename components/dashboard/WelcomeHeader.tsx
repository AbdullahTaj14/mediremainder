"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useMedicineStore } from "@/components/providers/MedicineProvider";
import { getGreeting } from "@/lib/date";

const WELCOME_FLAG = "medireminder:welcomed";

export function WelcomeHeader({ firstName }: { firstName: string | null }) {
  const { now, occurrences, isHydrated } = useMedicineStore();
  const greeting = getGreeting(now);
  const scheduledCount = occurrences.length;

  useEffect(() => {
    if (!isHydrated) return;
    if (window.sessionStorage.getItem(WELCOME_FLAG)) return;
    window.sessionStorage.setItem(WELCOME_FLAG, "1");
    toast.success(`Welcome back${firstName ? `, ${firstName}` : ""}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h1 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
        {greeting}
        {firstName ? `, ${firstName}` : ""}
        <span className="ml-1">👋</span>
      </h1>
      <p className="mt-2 text-sm text-muted sm:text-base">
        {isHydrated
          ? scheduledCount > 0
            ? `You have ${scheduledCount} medicine${scheduledCount === 1 ? "" : "s"} scheduled today.`
            : "You have no medicines scheduled today."
          : "Loading your schedule…"}
      </p>
    </motion.div>
  );
}
