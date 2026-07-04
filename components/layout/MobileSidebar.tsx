"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Pill, X } from "lucide-react";
import { SidebarNav } from "@/components/layout/SidebarNav";

export function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          />
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-surface px-4 py-6 shadow-2xl lg:hidden"
          >
            <div className="mb-8 flex items-center justify-between px-2">
              <Link href="/dashboard" onClick={onClose} className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                  <Pill className="h-5 w-5" />
                </span>
                <span className="text-lg font-semibold text-text">MediReminder</span>
              </Link>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-lg p-1.5 text-muted transition hover:bg-white/5 hover:text-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarNav onNavigate={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
